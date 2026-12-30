import { services, validContact } from "../src/data/services.js";
import { profile } from "../src/data/profile.js";

const reply = (status, error) =>
  Response.json(error ? { error } : { saved: true }, {
    status,
    headers: { "Cache-Control": "no-store" },
  });

async function notify(env, lead) {
  let status = "failed";
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + env.RESEND_API_KEY,
        "Idempotency-Key": lead.id,
      },
      signal: AbortSignal.timeout(8000),
      body: JSON.stringify({
        from: env.RESEND_FROM || "KN Studio <onboarding@resend.dev>",
        to: [profile.email],
        subject: "New enquiry — " + lead.service,
        text: [
          lead.name,
          lead.contact,
          lead.service,
          "",
          lead.description,
        ].join("\n"),
        ...(lead.contact.includes("@") ? { reply_to: lead.contact } : {}),
      }),
    });
    if (response.ok) status = "accepted";
  } catch {
    status = "failed";
  }
  await env.DB.prepare("UPDATE enquiries SET notification_status=? WHERE id=?")
    .bind(status, lead.id)
    .run();
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (!url.pathname.startsWith("/api/")) return env.ASSETS.fetch(request);
    if (url.pathname !== "/api/enquiries")
      return reply(404, "Unknown endpoint.");
    if (request.method !== "POST") return reply(405, "POST required.");
    const origin = request.headers.get("origin");
    if (origin && origin !== url.origin)
      return reply(403, "Please submit from the portfolio.");
    if (
      request.headers.get("content-type")?.split(";")[0].trim() !==
      "application/json"
    )
      return reply(415, "JSON required.");
    if (Number(request.headers.get("content-length")) > 16384)
      return reply(413, "Message too long.");
    try {
      const limit = await env.CONTACT_LIMIT.limit({
        key: request.headers.get("CF-Connecting-IP") || "local",
      });
      if (!limit.success)
        return reply(429, "Please wait a minute before trying again.");
      const data = await request.json().catch(() => null);
      if (!data || data.website) return reply(400, "Invalid form.");
      const get = (k) => (typeof data[k] === "string" ? data[k].trim() : "");
      const id = get("id"),
        name = get("name"),
        contact = get("contact"),
        service = get("service"),
        description = get("description");
      if (
        !/^[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i.test(id) ||
        !name ||
        name.length > 100 ||
        !description ||
        description.length > 1500 ||
        !services.includes(service)
      )
        return reply(400, "Check your name, service and project description.");
      if (contact.length > 254 || !validContact(contact))
        return reply(
          400,
          "Enter an email or WhatsApp number with country code.",
        );
      const insert = await env.DB.prepare(
        "INSERT INTO enquiries(id,name,contact,service,description,notification_status) VALUES(?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING",
      )
        .bind(
          id,
          name,
          contact,
          service,
          description,
          env.RESEND_API_KEY ? "pending" : "unconfigured",
        )
        .run();
      if (!insert.success) throw Error("Insert failed");
      if (insert.meta.changes && env.RESEND_API_KEY)
        ctx.waitUntil(notify(env, { id, name, contact, service, description }));
      return reply(201);
    } catch {
      return reply(
        503,
        "Couldn’t save your enquiry. Please retry or contact us directly.",
      );
    }
  },
};

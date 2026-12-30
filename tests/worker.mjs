import { DatabaseSync } from "node:sqlite";
import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
import worker from "../worker/index.js";
const db = new DatabaseSync(":memory:");
db.exec(readFileSync("migrations/0001_enquiries.sql", "utf8"));
const env = {
  DB: {
    prepare(sql) {
      return {
        bind(...args) {
          return {
            run() {
              return { success: true, meta: db.prepare(sql).run(...args) };
            },
          };
        },
      };
    },
  },
  CONTACT_LIMIT: { limit: () => ({ success: true }) },
};
const tasks = [];
const ctx = {
  waitUntil(promise) {
    tasks.push(promise);
  },
};
const lead = {
  id: crypto.randomUUID(),
  name: "Test",
  contact: "test@example.org",
  service: "Prototype",
  description: "A booking page",
};
async function submit(body) {
  const response = await worker.fetch(
    new Request("https://site.test/api/enquiries", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    }),
    env,
    ctx,
  );
  return response.status;
}
assert.equal(await submit({ ...lead, contact: "invalid" }), 400);
assert.equal(await submit({ ...lead, service: "invalid" }), 400);
assert.equal(await submit(lead), 201);
assert.equal(await submit(lead), 201);
assert.equal(db.prepare("SELECT count(*) AS n FROM enquiries").get().n, 1);
env.RESEND_API_KEY = "fake";
const original = globalThis.fetch;
try {
  for (const ok of [true, false]) {
    let mail;
    globalThis.fetch = async (url, opts) => {
      mail = JSON.parse(opts.body);
      return { ok };
    };
    const id = crypto.randomUUID();
    assert.equal(
      await submit({ ...lead, id, contact: "+91 90000 00000" }),
      201,
    );
    await Promise.all(tasks);
    assert.ok(mail.subject.includes(lead.service));
    assert.equal(
      db
        .prepare(
          "SELECT notification_status AS state FROM enquiries WHERE id=?",
        )
        .get(id).state,
      ok ? "accepted" : "failed",
    );
  }
} finally {
  globalThis.fetch = original;
}
env.CONTACT_LIMIT.limit = () => ({ success: false });
assert.equal(await submit(lead), 429);
console.log(
  "Worker validation, deduplication, notification and limit checks passed.",
);

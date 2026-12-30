import React, { useEffect, useRef, useState } from "react";
import { profile } from "../data/profile";
import { services, validContact } from "../data/services";
import "./Contact.css";

export default function Contact({ service, setService }) {
  const [copy, setCopy] = useState("Copy email");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const last = useRef({});
  useEffect(() => {
    setSent(false);
    setMessage("");
  }, [service]);
  const email = "mailto:" + profile.email;
  const offline = location.protocol === "file:";
  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (!validContact(data.contact.trim())) {
      setMessage("Enter an email or WhatsApp number with country code.");
      form.elements.contact.focus();
      return;
    }
    const key = JSON.stringify(data);
    if (key !== last.current.key)
      last.current = { key, id: crypto.randomUUID() };
    setBusy(true);
    setMessage("");
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, id: last.current.id }),
        signal: AbortSignal.timeout(15000),
      });
      const result = await response.json();
      if (!response.ok || !result.saved) {
        setMessage(result.error || "Please try again.");
        return;
      }
      last.current = {};
      form.reset();
      setSent(true);
    } catch {
      setMessage(
        "We couldn’t confirm your enquiry. Retry or contact us by email or WhatsApp.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section id="contact" className="split">
      <div>
        <h2>Let’s talk</h2>
        <p>Share a few details or talk directly with Karthik.</p>
        <div className="contact-options">
          <a
            href={
              profile.booking ||
              email +
                "?subject=" +
                encodeURIComponent("15-minute call request") +
                "&body=" +
                encodeURIComponent(
                  "Hi Karthik, could we schedule a 15-minute call? My time zone and availability are ",
                )
            }
          >
            {profile.booking ? "Book" : "Request"} a 15-min call ↗
          </a>
          <a
            href={"https://wa.me/" + profile.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp ↗
          </a>
        </div>
        <div className="email-line">
          <a
            href={
              email + "?subject=" + encodeURIComponent("Enquiry — " + service)
            }
          >
            {profile.email}
          </a>
          <button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(profile.email);
                setCopy("Copied");
              } catch {
                setCopy("Select the email to copy");
              }
              setTimeout(() => setCopy("Copy email"), 2400);
            }}
          >
            {copy}
          </button>
        </div>
      </div>
      <form
        onSubmit={submit}
        className="intake"
        onInput={() => {
          setSent(false);
          setMessage("");
        }}
      >
        <fieldset disabled={busy}>
          <label>
            Name
            <input
              name="name"
              autoComplete="name"
              maxLength={100}
              required
              placeholder="Your name"
            />
          </label>
          <label>
            Email or WhatsApp
            <input
              name="contact"
              autoComplete="email"
              autoCapitalize="none"
              maxLength={254}
              required
              placeholder="Email or +country code and number"
            />
          </label>
          <label>
            What do you need?
            <select
              name="service"
              value={service}
              onChange={(e) => setService(e.target.value)}
            >
              {services.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            Project description
            <textarea
              name="description"
              maxLength={1500}
              rows={3}
              required
              placeholder="What would you like to build or improve?"
            />
          </label>
          <input hidden name="website" autoComplete="off" tabIndex={-1} />
        </fieldset>
        <small>We’ll store these details to respond to your enquiry.</small>
        {offline ? (
          <a
            className="submit"
            href={
              "https://portfolio.karthiknani347.workers.dev/?service=" +
              encodeURIComponent(service) +
              "#contact"
            }
          >
            Open live form ↗
          </a>
        ) : (
          <button type="submit" className="submit" disabled={busy}>
            {busy ? "Sending…" : "Send enquiry →"}
          </button>
        )}
        <div role="status">
          {sent ? "Thanks, we’ve received your enquiry." : message}
        </div>
      </form>
    </section>
  );
}

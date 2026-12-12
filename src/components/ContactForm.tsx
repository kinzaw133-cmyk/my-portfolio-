"use client";

import { useState } from "react";
import { me } from "@/lib/data";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<{
    type: "idle" | "sending" | "ok" | "err";
    text: string;
  }>({ type: "idle", text: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const combinedMessage = subject.trim()
      ? `Subject: ${subject.trim()}\n\n${message.trim()}`
      : message.trim();

    if (combinedMessage.length < 10) {
      setStatus({
        type: "err",
        text: "Please enter at least 10 characters in your message.",
      });
      return;
    }

    setStatus({ type: "sending", text: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: combinedMessage,
          website,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatus({
          type: "err",
          text: json.error || "Could not send message. Please try again.",
        });
        return;
      }
      setStatus({
        type: "ok",
        text: "Message sent! Kinza will get back to you soon.",
      });
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus({
        type: "err",
        text: "Network error while sending message. Please try again.",
      });
    }
  }

  return (
    <div className="mx-auto mt-10 max-w-2xl">
      <form
        onSubmit={onSubmit}
        className="glass-card contact-form p-6 sm:p-8"
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Name *"
              className="form-control"
              aria-label="Name"
            />
          </div>
          <div>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              maxLength={120}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email *"
              className="form-control"
              aria-label="Email"
            />
          </div>
        </div>

        <div className="mt-4">
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            maxLength={120}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder="Subject *"
            className="form-control"
            aria-label="Subject"
          />
        </div>

        <div className="mt-4">
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            maxLength={2000}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Your message *"
            className="form-control resize-y"
            aria-label="Your message"
          />
        </div>

        {/* Honeypot anti-spam field */}
        <input
          id="contact-website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          className="hidden"
          aria-hidden="true"
        />

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <button
            type="submit"
            disabled={status.type === "sending"}
            className="send-btn"
          >
            {status.type === "sending" ? "Sending..." : "Send Message ↗"}
          </button>

          {status.text && (
            <p
              className={`text-sm font-medium ${
                status.type === "ok" ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {status.text}
            </p>
          )}
        </div>
      </form>

      {/* Contact Direct Info */}
      <div className="contact-info mt-10 flex flex-wrap justify-center gap-x-8 gap-y-3 text-center text-[15px]">
        <div>
          <span className="text-[var(--muted-text)]">Email: </span>
          <a href={`mailto:${me.email}`} className="contact-link">
            {me.email}
          </a>
        </div>
        <div>
          <span className="text-[var(--muted-text)]">GitHub: </span>
          <a
            href={me.github}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            @{me.githubUser}
          </a>
        </div>
        <div>
          <span className="text-[var(--muted-text)]">LinkedIn: </span>
          <a
            href={me.linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-link"
          >
            Kinza Noor
          </a>
        </div>
      </div>
    </div>
  );
}

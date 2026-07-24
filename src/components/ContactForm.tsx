"use client";

import { useState } from "react";
import { business } from "@/lib/business";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const firstName = String(data.get("firstName") || "");
    const lastName = String(data.get("lastName") || "");
    const email = String(data.get("email") || "");
    const message = String(data.get("message") || "");

    const subject = encodeURIComponent(
      `Website inquiry from ${firstName} ${lastName}`.trim()
    );
    const body = encodeURIComponent(
      `Name: ${firstName} ${lastName}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `${business.emailHref}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="firstName" className="block text-sm font-semibold text-brand-navy-900">
            First name
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            className="mt-1 w-full rounded-md border border-black/15 px-3 py-2 text-base outline-none focus:border-brand-blue-600 focus:ring-2 focus:ring-brand-blue-100"
          />
        </div>
        <div>
          <label htmlFor="lastName" className="block text-sm font-semibold text-brand-navy-900">
            Last name
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            className="mt-1 w-full rounded-md border border-black/15 px-3 py-2 text-base outline-none focus:border-brand-blue-600 focus:ring-2 focus:ring-brand-blue-100"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-semibold text-brand-navy-900">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="mt-1 w-full rounded-md border border-black/15 px-3 py-2 text-sm outline-none focus:border-brand-blue-600 focus:ring-2 focus:ring-brand-blue-100"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-semibold text-brand-navy-900">
          Write a message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="mt-1 w-full rounded-md border border-black/15 px-3 py-2 text-sm outline-none focus:border-brand-blue-600 focus:ring-2 focus:ring-brand-blue-100"
        />
      </div>

      <button
        type="submit"
        className="w-full rounded-md bg-brand-blue-600 px-6 py-3 text-base font-bold text-white transition-colors hover:bg-brand-blue-500 sm:w-auto"
      >
        Submit
      </button>

      {status === "sent" && (
        <p className="text-sm font-semibold text-brand-blue-600">
          Opening your email app with your message ready to send to{" "}
          {business.email}. If it doesn&apos;t open, email us directly.
        </p>
      )}
      <p className="text-xs text-black/40">
        Submitting opens your email app with this message pre-filled and
        addressed to {business.email}, so nothing gets lost.
      </p>
    </form>
  );
}

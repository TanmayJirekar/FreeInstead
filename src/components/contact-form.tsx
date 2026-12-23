"use client";

import type { FormEvent } from "react";
import { contactEmail } from "@/data/site";

export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name");
    const senderEmail = formData.get("email");
    const topic = formData.get("topic");
    const message = formData.get("message");
    const subject = `freeInstead ${topic}`;
    const body = [
      `Name: ${name}`,
      `Reply email: ${senderEmail}`,
      "",
      String(message),
    ].join("\n");

    window.location.href = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-8 space-y-5 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
    >
      <label className="block text-sm font-semibold">
        Your name
        <input
          className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 outline-none focus:border-[var(--primary)]"
          name="name"
          autoComplete="name"
          required
        />
      </label>
      <label className="block text-sm font-semibold">
        Your email
        <input
          className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 outline-none focus:border-[var(--primary)]"
          name="email"
          type="email"
          autoComplete="email"
          required
        />
      </label>
      <label className="block text-sm font-semibold">
        What is this about?
        <select
          className="mt-2 h-11 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] px-3 outline-none focus:border-[var(--primary)]"
          name="topic"
          defaultValue="advertising inquiry"
        >
          <option value="advertising inquiry">Advertising</option>
          <option value="general inquiry">General question</option>
        </select>
      </label>
      <label className="block text-sm font-semibold">
        Message
        <textarea
          className="mt-2 min-h-36 w-full rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 outline-none focus:border-[var(--primary)]"
          name="message"
          required
        />
      </label>
      <button
        type="submit"
        className="rounded-lg bg-[var(--primary)] px-5 py-3 text-sm font-bold text-white hover:bg-[#302db7]"
      >
        Open email to send
      </button>
      <p className="text-xs leading-5 text-[#64728e]">
        This opens your email app with a prepared message. You will need to send it there.
      </p>
    </form>
  );
}

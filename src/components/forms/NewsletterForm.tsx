"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <p className="label-caps text-on-primary">
        Thank you — you&apos;re on the list.
      </p>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // No backend configured yet — see extraction/site-spec.md (Open Questions).
        setSubmitted(true);
      }}
      className="flex flex-col items-end gap-gutter border-b border-on-primary-container/30 pb-stack-sm md:flex-row"
    >
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="YOUR EMAIL ADDRESS"
        aria-label="Your email address"
        className="label-caps w-full border-none bg-transparent p-0 text-on-primary placeholder:text-on-primary-container/40 focus:outline-none focus:ring-0"
      />
      <button
        type="submit"
        className="label-caps whitespace-nowrap text-on-primary transition-all hover:italic"
      >
        Subscribe
      </button>
    </form>
  );
}

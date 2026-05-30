"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";

const fieldClass =
  "w-full border-0 border-b border-primary bg-transparent px-0 py-2 transition-all focus:border-b-2 focus:outline-none focus:ring-0";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="border border-outline-variant bg-surface-low p-stack-lg">
        <h3 className="mb-stack-sm font-headline text-headline italic">
          Thank you.
        </h3>
        <p className="font-body text-body-lg text-on-surface-variant">
          Your inquiry is on its way. Expect a personal note in your inbox
          within 48 hours.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        // No backend configured yet — see extraction/site-spec.md (Open Questions).
        setSubmitted(true);
      }}
      className="space-y-stack-lg"
    >
      {/* Love-letter intro */}
      <div className="space-y-stack-md">
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <span className="whitespace-nowrap font-headline text-headline">
            Dear Elara, we are
          </span>
          <input
            type="text"
            required
            placeholder="Your full names"
            aria-label="Your full names"
            className={`${fieldClass} font-headline text-headline italic placeholder:opacity-30`}
          />
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <span className="whitespace-nowrap font-headline text-headline">
            celebrating our wedding on
          </span>
          <input
            type="date"
            required
            aria-label="Wedding date"
            className={`${fieldClass} font-headline text-headline`}
          />
        </div>
        <div className="flex flex-col gap-3 md:flex-row md:items-end">
          <span className="whitespace-nowrap font-headline text-headline">
            at the stunning
          </span>
          <input
            type="text"
            required
            placeholder="Venue & Location"
            aria-label="Venue and location"
            className={`${fieldClass} font-headline text-headline italic placeholder:opacity-30`}
          />
        </div>
      </div>

      {/* Secondary details */}
      <div className="grid grid-cols-1 gap-stack-lg pt-stack-md md:grid-cols-2">
        <div className="space-y-stack-sm">
          <label className="label-caps text-on-surface-variant">
            Approximate Guest Count
          </label>
          <select
            defaultValue="Traditional (30 - 150)"
            aria-label="Approximate guest count"
            className={`${fieldClass} appearance-none font-body text-body-lg`}
          >
            <option>Intimate (under 30)</option>
            <option>Traditional (30 - 150)</option>
            <option>Grand Celebration (150+)</option>
          </select>
        </div>
        <div className="space-y-stack-sm">
          <label className="label-caps text-on-surface-variant">
            How Did You Find Us?
          </label>
          <input
            type="text"
            placeholder="Instagram, Vogue, Friend..."
            aria-label="How did you find us"
            className={`${fieldClass} font-body text-body-lg placeholder:opacity-30`}
          />
        </div>
      </div>

      {/* Freeform */}
      <div className="space-y-stack-sm pt-stack-md">
        <label className="label-caps text-on-surface-variant">
          Tell Us More About the Vision
        </label>
        <textarea
          rows={4}
          placeholder="Share your story, your aesthetic, and what photography means to you..."
          aria-label="Tell us more about the vision"
          className={`${fieldClass} resize-none font-body text-body-lg italic placeholder:opacity-30`}
        />
      </div>

      {/* Submit */}
      <div className="flex justify-start pt-stack-lg">
        <button
          type="submit"
          className="label-caps group flex items-center gap-2 bg-primary px-stack-lg py-stack-md text-on-primary transition-opacity hover:opacity-90"
        >
          <span>Send Inquiry</span>
          <ArrowRight
            className="h-4 w-4 transition-transform group-hover:translate-x-1"
            strokeWidth={1.5}
          />
        </button>
      </div>
    </form>
  );
}

import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${siteConfig.legalName} collects, uses, and protects the information you share through this site.`,
  alternates: { canonical: "/privacy" },
  robots: { index: false },
};

export default function PrivacyPage() {
  return (
    <Container className="min-h-screen max-w-3xl pt-section-gap pb-section-gap">
      <span className="label-caps text-on-surface-variant">Legal</span>
      <h1 className="mb-stack-lg mt-stack-sm font-headline text-display md:text-display-lg italic">
        Privacy Policy
      </h1>

      <div className="space-y-stack-lg font-body text-body-lg text-on-surface-variant">
        <p>
          {siteConfig.legalName} respects your privacy. This page explains, in
          plain terms, what information we collect when you contact us and how we
          use it.
        </p>

        <div className="space-y-stack-sm">
          <h2 className="font-headline text-headline text-on-surface">
            Information we collect
          </h2>
          <p>
            When you submit an inquiry or subscribe to The Dispatch, we collect
            the details you provide — such as your names, wedding date, venue,
            and email address — solely to respond to you and to share relevant
            updates about our work.
          </p>
        </div>

        <div className="space-y-stack-sm">
          <h2 className="font-headline text-headline text-on-surface">
            How we use it
          </h2>
          <p>
            We use your information only to reply to your inquiry, prepare a
            proposal, and (if you opt in) send seasonal journal dispatches. We do
            not sell or rent your information to third parties.
          </p>
        </div>

        <div className="space-y-stack-sm">
          <h2 className="font-headline text-headline text-on-surface">Contact</h2>
          <p>
            For any questions about your data, or to request its removal, email
            us at{" "}
            <a
              href={siteConfig.emailHref}
              className="underline decoration-1 underline-offset-4 hover:opacity-70"
            >
              {siteConfig.email}
            </a>
            .
          </p>
        </div>

        <p className="label-caps text-on-surface-variant">
          Last updated · {siteConfig.copyrightYear}
        </p>
      </div>
    </Container>
  );
}

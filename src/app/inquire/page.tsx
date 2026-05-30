import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/forms/ContactForm";

export const metadata: Metadata = {
  title: "Inquire — Let's Talk Dates",
  description:
    "Tell me your story. Inquiry isn't just a form; it's the first page of our collaboration. Replies within 48 hours.",
  alternates: { canonical: "/inquire" },
};

export default function InquirePage() {
  return (
    <>
      <Container className="min-h-screen pt-section-gap pb-section-gap">
        <div className="grid grid-cols-1 gap-gutter md:grid-cols-12">
          {/* Left narrative */}
          <section className="flex flex-col space-y-stack-md md:col-span-12 lg:col-span-4">
            <span className="label-caps tracking-[0.3em] text-on-surface-variant">
              Let&apos;s Connect
            </span>
            <h1 className="font-headline text-display md:text-display-lg leading-tight">
              Tell me your story.
            </h1>
            <p className="max-w-sm font-body text-body-lg text-on-surface-variant">
              Inquiry isn&apos;t just a form; it&apos;s the first page of our
              collaboration. I am here to document your day with the reverence it
              deserves.
            </p>
            <div className="mt-stack-lg border-t border-outline-variant pt-stack-lg">
              <p className="label-caps mb-stack-sm text-primary">Response Time</p>
              <p className="font-body italic">
                I reply to every inquiry within 48 hours. Expect a personal note
                in your inbox shortly.
              </p>
            </div>
            <div className="pt-stack-md">
              <p className="label-caps mb-stack-sm text-primary">Direct Email</p>
              <a
                href={siteConfig.emailHref}
                className="font-body text-body-lg underline decoration-1 underline-offset-4 transition-opacity hover:opacity-70"
              >
                {siteConfig.email}
              </a>
            </div>
          </section>

          {/* Form */}
          <section className="mt-stack-lg md:col-span-12 lg:col-span-7 lg:col-start-6 lg:mt-0">
            <ContactForm />
          </section>
        </div>
      </Container>

      {/* Cinematic visual block */}
      <section className="overflow-hidden bg-primary-container px-margin-mobile py-section-gap md:px-margin-desktop">
        <div className="grid grid-cols-1 items-center gap-gutter md:grid-cols-12">
          <div className="space-y-stack-md text-on-primary md:col-span-5">
            <h2 className="font-headline text-headline italic">
              &ldquo;Light is the quiet narrator of our most profound
              moments.&rdquo;
            </h2>
            <p className="font-body text-on-primary-container opacity-80">
              Documenting love across continents. From the sun-drenched hills of
              Tuscany to the minimalist lofts of New York City.
            </p>
          </div>
          <div className="relative h-[400px] md:col-span-7 md:h-[600px]">
            <Image
              src="/images/inquire/couple-corridor-bw.jpg"
              alt="A cinematic black and white photograph of a wedding couple walking through a minimalist architectural corridor with high-contrast lighting and the bride's lace veil flowing behind her."
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover grayscale"
            />
          </div>
        </div>
      </section>
    </>
  );
}

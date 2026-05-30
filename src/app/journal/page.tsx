import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Journal — Stories & Insight",
  description:
    "A collection of stories, light, and quiet moments documented through the lens of fine art wedding photography.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  return (
    <>
      {/* Header */}
      <Container className="grid grid-cols-12 gap-gutter pt-[120px] pb-section-gap">
        <div className="col-span-12 md:col-span-8">
          <h1 className="mb-stack-sm font-headline text-display md:text-display-lg italic">
            Journal
          </h1>
          <p className="max-w-xl font-body text-body-lg text-on-surface-variant">
            A collection of stories, light, and quiet moments documented through
            the lens of fine art wedding photography.
          </p>
        </div>
      </Container>

      {/* Entries */}
      <div className="space-y-section-gap pb-section-gap">
        {/* Post 1 — asymmetric left */}
        <article className="group grid grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
          <FadeIn className="relative col-span-12 h-[420px] overflow-hidden md:col-span-10 md:h-[716px]" y={0}>
            <Image
              src="/images/journal/highlands-elowen-james.jpg"
              alt="A cinematic wide shot of a bridal couple walking through a misty, emerald green forest at dawn in high-end minimalist wedding attire."
              fill
              priority
              sizes="(max-width: 768px) 100vw, 83vw"
              className="object-cover grayscale-[20%]"
            />
          </FadeIn>
          <FadeIn
            delay={0.15}
            className="z-10 col-span-12 mt-stack-md border border-outline-variant/30 bg-surface p-stack-lg md:col-span-5 md:col-start-7 md:-mt-stack-lg"
          >
            <div className="mb-stack-sm flex items-center space-x-4">
              <span className="label-caps text-on-surface-variant">
                October 14, 2023
              </span>
              <span className="h-1 w-1 rounded-full bg-outline" />
              <span className="label-caps text-on-surface-variant">
                8 Min Read
              </span>
            </div>
            <h2 className="mb-stack-md font-headline text-headline transition-all duration-500 group-hover:italic">
              The Silence of the Highlands: Elowen &amp; James
            </h2>
            <p className="mb-stack-lg font-body text-on-surface-variant">
              An intimate documentation of a quiet elopement in the Scottish
              Highlands, where the weather dictated the narrative and the light
              carved silhouettes against the granite cliffs.
            </p>
            <Link
              href="/journal"
              className="label-caps border-b border-on-surface pb-1"
            >
              Read Entry
            </Link>
          </FadeIn>
        </article>

        {/* Post 2 — asymmetric right */}
        <article className="group grid grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
          <FadeIn
            delay={0.15}
            className="order-2 col-span-12 self-center md:order-1 md:col-span-3"
          >
            <div className="space-y-stack-sm">
              <span className="label-caps text-on-surface-variant">
                September 28, 2023
              </span>
              <h2 className="font-headline text-headline transition-all duration-500 group-hover:italic">
                Light as a Narrative Tool
              </h2>
              <p className="font-body text-on-surface-variant">
                Exploring the emotional resonance of harsh shadows and
                high-contrast environments in editorial wedding photography.
              </p>
              <div className="pt-stack-sm">
                <Link
                  href="/journal"
                  className="label-caps border-b border-on-surface pb-1"
                >
                  View Essay
                </Link>
              </div>
            </div>
          </FadeIn>
          <FadeIn className="relative order-1 col-span-12 h-[460px] overflow-hidden md:order-2 md:col-span-8 md:col-start-5 md:h-[819px]" y={0}>
            <Image
              src="/images/journal/light-narrative-portrait.jpg"
              alt="A high-contrast black and white editorial portrait of a woman in a structured silk gown, with strong sunlight creating deep architectural shadows."
              fill
              sizes="(max-width: 768px) 100vw, 66vw"
              className="object-cover"
            />
          </FadeIn>
        </article>

        {/* Post 3 — center focused */}
        <article className="group grid grid-cols-12 gap-gutter px-margin-mobile md:px-margin-desktop">
          <FadeIn className="relative col-span-12 h-[420px] overflow-hidden md:col-span-10 md:col-start-2 md:h-[614px]" y={0}>
            <Image
              src="/images/journal/geometry-olive-grove.jpg"
              alt="A panoramic shot of an outdoor long-table wedding reception set in an olive grove at sunset, with minimalist white linens and tall candles."
              fill
              sizes="(max-width: 768px) 100vw, 83vw"
              className="object-cover"
            />
          </FadeIn>
          <FadeIn delay={0.15} className="col-span-12 mt-stack-lg text-center md:col-span-6 md:col-start-4">
            <div className="mb-stack-sm flex items-center justify-center space-x-4">
              <span className="label-caps text-on-surface-variant">
                August 12, 2023
              </span>
              <span className="label-caps text-on-surface-variant">
                12 Min Read
              </span>
            </div>
            <h2 className="mb-stack-md font-headline text-headline transition-all duration-500 group-hover:italic">
              The Geometry of Celebration
            </h2>
            <p className="mx-auto max-w-lg font-body text-on-surface-variant">
              How architectural layouts and symmetrical table-scapes provide the
              structural frame for chaotic, emotional moments during a grand
              celebration.
            </p>
          </FadeIn>
        </article>
      </div>

      {/* Newsletter */}
      <section className="bg-primary-container px-margin-mobile py-section-gap text-on-primary md:px-margin-desktop">
        <div className="mx-auto max-w-4xl text-center">
          <span className="label-caps mb-stack-sm block text-on-primary-container opacity-60">
            The Dispatch
          </span>
          <h3 className="mb-stack-lg font-headline text-headline text-on-primary">
            Inward reflections on light and life, delivered seasonally.
          </h3>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}

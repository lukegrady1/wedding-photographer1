import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/lib/site-config";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "About — Elara Vance",
  description:
    "Meet Elara Vance, founder and lead photographer. An approach that is direct, human, and intentionally silent — documenting how the day felt, not just how it looked.",
  alternates: { canonical: "/about" },
};

const philosophy = [
  {
    n: "01",
    title: "Editorial Honesty",
    body: "We avoid the typical fairytale filter. Our work is grounded in reality, using cinematic compositions to elevate real emotions into art. We prioritize raw, unscripted human interaction over traditional wedding tropes.",
  },
  {
    n: "02",
    title: "Intentional Silence",
    body: "Our presence is minimal. We don't direct your day; we observe it. By remaining unobtrusive, we allow the natural energy of your celebration to unfold, capturing the intimacy that only happens when people forget the camera is there.",
  },
  {
    n: "03",
    title: "Timeless Geometry",
    body: "Trends fade, but structure is eternal. We utilize architectural framing and light-play to create images that feel as relevant fifty years from now as they do today. Every frame is a structural anchor for your memories.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Photographer intro */}
      <Container className="grid grid-cols-1 items-start gap-gutter pt-[120px] py-section-gap md:grid-cols-12">
        <FadeIn className="group md:col-span-5">
          <div className="relative aspect-[4/5] w-full overflow-hidden bg-surface-container">
            <Image
              src="/images/about/elara-vance-portrait.jpg"
              alt="A cinematic, candid portrait of the photographer Elara Vance holding a vintage film camera in a softly lit, minimalist studio."
              fill
              priority
              sizes="(max-width: 768px) 100vw, 42vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="mt-stack-sm flex items-baseline justify-between border-t border-primary pt-2">
            <span className="label-caps">{siteConfig.photographer.name}</span>
            <span className="label-caps opacity-50">
              {siteConfig.photographer.role}
            </span>
          </div>
        </FadeIn>

        <FadeIn delay={0.15} className="flex flex-col space-y-stack-md md:col-span-6 md:col-start-7">
          <h1 className="font-headline text-display md:text-display-lg leading-none">
            The art of <br />
            noticing.
          </h1>
          <div className="grid max-w-[65ch] grid-cols-1 gap-gutter md:grid-cols-2">
            <p className="font-body text-body-lg leading-relaxed text-on-surface">
              I believe the most profound moments aren&apos;t found in the poses
              we rehearse, but in the spaces between them. My journey into
              wedding photography didn&apos;t start with weddings; it started
              with street photography in Paris, where I learned that a split
              second of honesty is worth more than a thousand staged smiles.
            </p>
            <p className="font-body leading-relaxed text-on-surface-variant">
              When I document a wedding, I&apos;m not just there to record an
              event. I&apos;m there to witness a legacy. I look for the quiet
              hand on a shoulder, the intake of breath before the doors open,
              and the way the light catches the dust in an old church. My
              approach is direct, human, and intentionally silent. I want you to
              remember how the day felt, not just how it looked.
            </p>
          </div>
          <div className="pt-stack-md">
            <div className="mb-stack-sm h-px w-24 bg-primary" />
            <p className="font-body italic text-on-surface">
              &ldquo;I don&apos;t just take pictures; I curate evidence that you
              were here, and that you were loved.&rdquo;
            </p>
          </div>
        </FadeIn>
      </Container>

      {/* Philosophy */}
      <section className="overflow-hidden bg-primary-container px-margin-mobile py-section-gap text-on-primary md:px-margin-desktop">
        <div className="mx-auto max-w-6xl">
          <div className="mb-stack-lg border-b border-on-primary-container pb-4">
            <span className="label-caps text-on-primary-container">
              Our Philosophy
            </span>
          </div>
          <div className="grid grid-cols-1 gap-stack-lg md:grid-cols-3">
            {philosophy.map((p, i) => (
              <FadeIn key={p.n} delay={i * 0.15} className="group space-y-stack-sm">
                <span className="font-headline text-headline opacity-30 transition-opacity group-hover:opacity-100">
                  {p.n}
                </span>
                <h3 className="font-headline text-[28px] leading-tight">
                  {p.title}
                </h3>
                <p className="font-body text-on-primary-container">{p.body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Asymmetric image break */}
      <Container className="grid grid-cols-12 gap-gutter py-section-gap">
        <FadeIn className="col-span-12 md:col-span-7 md:col-start-2" y={0}>
          <div className="relative aspect-[21/9] w-full overflow-hidden bg-surface-container">
            <Image
              src="/images/about/lake-como-courtyard.jpg"
              alt="A breathtaking cinematic 21:9 wide-angle shot of a couple walking through a minimalist, brutalist concrete courtyard during sunset with long, dramatic shadows."
              fill
              sizes="(max-width: 768px) 100vw, 58vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
        <div className="col-span-12 flex flex-col justify-end pb-stack-md md:col-span-3 md:col-start-9">
          <p className="label-caps mb-2 opacity-50">Lake Como, Italy</p>
          <p className="font-body italic">
            Finding the architectural soul of every celebration.
          </p>
        </div>
      </Container>

      {/* CTA */}
      <section className="border-y border-outline-variant bg-surface-low px-margin-mobile py-section-gap text-center md:px-margin-desktop">
        <div className="mx-auto max-w-2xl space-y-stack-md">
          <h2 className="font-headline text-headline">
            Ready to document your story?
          </h2>
          <p className="px-8 font-body text-body-lg text-on-surface-variant">
            {siteConfig.commitment}
          </p>
          <div className="pt-stack-md">
            <Button href="/inquire" variant="evergreen">
              Check Available Dates
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}

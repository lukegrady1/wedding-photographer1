import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/motion/FadeIn";

const featured = [
  {
    location: "LAKE COMO, ITALY",
    couple: "Elena & Julian",
    src: "/images/home/elena-julian-lake-como.jpg",
    alt: "A sophisticated, high-contrast wedding portrait of a bride in a minimalist silk gown standing in an architectural, sun-drenched corridor.",
    aspect: "aspect-[3/4] md:aspect-[4/5]",
  },
  {
    location: "BIG SUR, CALIFORNIA",
    couple: "Maya & Theo",
    src: "/images/home/maya-theo-big-sur.jpg",
    alt: "A cinematic close-up of two hands intertwined, focusing on the intricate details of a vintage gold wedding band in a quiet garden.",
    aspect: "aspect-square",
  },
  {
    location: "LONDON, UK",
    couple: "The Loft Series",
    src: "/images/home/loft-series-london.jpg",
    alt: "A wide cinematic shot of a wedding reception in a brutalist concrete gallery space lit by hundreds of thin white candles.",
    aspect: "aspect-[3/2]",
  },
];

const steps = [
  {
    n: "01",
    title: "The Connection",
    body: "An initial conversation to ensure our visual philosophies align. We want to know what moves you.",
  },
  {
    n: "02",
    title: "The Presence",
    body: "On the day, we move like guests. No massive lighting rigs or intrusive gear. Just two eyes and a camera.",
  },
  {
    n: "03",
    title: "The Heirloom",
    body: "Your story delivered in a curated gallery and a hand-bound art book, designed to last generations.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────── */}
      <section className="relative flex min-h-[100svh] w-full items-end overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/home/hero-couple-coastal.jpg"
            alt="A cinematic, candid black and white photograph of a newly married couple running joyfully through a misty, minimalist coastal landscape."
            fill
            priority
            sizes="100vw"
            className="animate-kenburns object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent" />
        </div>

        {/* Booking status badge */}
        <div className="absolute right-margin-mobile top-28 z-10 flex items-center gap-2 border border-outline-variant bg-surface/90 px-4 py-2 md:right-margin-desktop">
          <span className="booking-dot" />
          <span className="label-caps text-[10px] text-on-surface">
            {siteConfig.bookingStatus}
          </span>
        </div>

        <Container className="relative z-10 w-full pb-24 md:pb-section-gap">
          <div className="max-w-4xl">
            <span className="label-caps mb-4 block tracking-[0.3em] text-on-primary">
              {siteConfig.businessName.toUpperCase()}
            </span>
            <h1 className="mb-stack-sm font-headline text-display md:text-display-lg leading-tight text-on-primary">
              Wedding photography for couples who&apos;d rather{" "}
              <span className="italic">feel it</span> than pose for it.
            </h1>
            <p className="mb-stack-lg max-w-xl font-body text-body-lg text-on-primary/90">
              Cinematic documentation for the unconventional, the understated,
              and the deeply connected.
            </p>
            <div className="flex flex-col gap-gutter sm:flex-row">
              <Button href="/inquire" variant="primary">
                Check Available Dates
              </Button>
              <Button href="/portfolio" variant="outlineLight">
                View Recent Weddings
              </Button>
            </div>
          </div>
        </Container>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="h-20 w-px bg-gradient-to-b from-on-primary to-transparent" />
        </div>
      </section>

      {/* ── Testimonial ──────────────────────────────── */}
      <Section tone="bone">
        <FadeIn className="mx-auto max-w-3xl text-center">
          <Quote
            className="mx-auto mb-stack-md h-12 w-12 text-on-primary-container"
            strokeWidth={1}
            fill="currentColor"
          />
          <h2 className="mb-stack-sm font-headline text-headline italic text-on-surface">
            &ldquo;They didn&apos;t just take photos; they captured how the day
            felt. Looking back at our album is like re-living the heartbeat of
            the celebration.&rdquo;
          </h2>
          <p className="label-caps text-on-surface-variant">
            Sarah &amp; Mike — married Oct 2025
          </p>
        </FadeIn>
      </Section>

      {/* ── Editorial Grid ───────────────────────────── */}
      <Container className="pb-section-gap">
        <div className="grid grid-cols-12 gap-gutter">
          <FadeIn className="col-span-12 md:col-span-7">
            <FeaturedCard {...featured[0]} />
          </FadeIn>
          <div className="col-span-12 flex flex-col justify-end space-y-section-gap md:col-span-5">
            <FadeIn delay={0.15}>
              <FeaturedCard {...featured[1]} />
            </FadeIn>
            <FadeIn delay={0.3}>
              <FeaturedCard {...featured[2]} />
            </FadeIn>
          </div>
        </div>
      </Container>

      {/* ── How it works ─────────────────────────────── */}
      <Section tone="surface-low">
        <div className="mx-auto max-w-6xl">
          <div className="mb-stack-lg grid grid-cols-12 items-center gap-gutter">
            <h2 className="col-span-12 font-headline text-display md:text-headline md:col-span-5">
              The process of silent documentation.
            </h2>
            <p className="col-span-12 font-body text-body-lg text-on-surface-variant md:col-span-6 md:col-start-7">
              We don&apos;t do shot lists or forced smiles. We arrive as
              observers, documenting the day as it unfolds naturally, ensuring
              your memories feel as real as the moments themselves.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-gutter md:grid-cols-3">
            {steps.map((step, i) => (
              <FadeIn
                key={step.n}
                delay={i * 0.15}
                className="border border-outline-variant bg-surface p-stack-md"
              >
                <span className="mb-stack-md block font-label text-4xl text-on-primary-container">
                  {step.n}
                </span>
                <h3 className="mb-4 font-headline text-xl">{step.title}</h3>
                <p className="font-body text-on-surface-variant">{step.body}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Section>

      {/* ── Final CTA ────────────────────────────────── */}
      <section className="relative overflow-hidden bg-primary py-section-gap text-on-primary">
        <div className="absolute right-0 top-0 h-full w-1/2 -skew-x-12 translate-x-1/4 bg-primary-container opacity-20" />
        <Container className="relative z-10">
          <FadeIn className="mx-auto max-w-4xl text-center">
            <span className="label-caps mb-stack-sm block tracking-[0.4em]">
              Secure Your Date
            </span>
            <h2 className="mb-stack-lg font-headline text-display md:text-display-lg italic">
              Let&apos;s document your legacy.
            </h2>
            <div className="flex flex-col justify-center gap-gutter sm:flex-row">
              <Button href="/inquire" variant="primary">
                Check Available Dates
              </Button>
              <Button href="/investment" variant="outlineLight">
                Request Pricing Guide
              </Button>
            </div>
          </FadeIn>
        </Container>
      </section>
    </>
  );
}

function FeaturedCard({
  src,
  alt,
  location,
  couple,
  aspect,
}: {
  src: string;
  alt: string;
  location: string;
  couple: string;
  aspect: string;
}) {
  return (
    <Link href="/portfolio" className="group block">
      <div className={`relative w-full overflow-hidden bg-surface-container ${aspect}`}>
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-1000 group-hover:scale-105"
        />
      </div>
      <div className="pt-stack-sm">
        <span className="label-caps text-on-surface-variant">{location}</span>
        <h3 className="mt-1 font-headline text-2xl text-on-surface">{couple}</h3>
      </div>
    </Link>
  );
}

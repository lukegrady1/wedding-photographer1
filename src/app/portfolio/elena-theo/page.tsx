import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Elena & Theo — Crane Estate",
  description:
    "An editorial wedding story at the Crane Estate, Ipswich MA — an intentional study in restraint and classicism.",
  alternates: { canonical: "/portfolio/elena-theo" },
};

export default function ElenaTheoGallery() {
  return (
    <>
      {/* Hero */}
      <header className="relative flex min-h-[100svh] w-full flex-col items-start justify-end overflow-hidden px-margin-mobile pb-24 pt-[120px] md:px-margin-desktop md:pb-section-gap">
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/gallery/hero-crane-estate.jpg"
            alt="A cinematic, editorial-style wedding photograph of a couple embracing in front of the grand, historic architecture of the Crane Estate at golden hour."
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        <div className="relative z-10 max-w-4xl">
          <span className="label-caps mb-stack-sm block text-white">
            September 24, 2023 — Ipswich, MA
          </span>
          <h1 className="font-headline text-display md:text-display-lg leading-tight text-white">
            Elena &amp; Theo at Crane Estate
          </h1>
        </div>
      </header>

      {/* Intro narrative */}
      <section className="grid grid-cols-12 gap-gutter bg-surface px-margin-mobile py-section-gap md:px-margin-desktop">
        <FadeIn className="col-span-12 md:col-span-6 md:col-start-2 lg:col-span-5 lg:col-start-3">
          <h2 className="mb-stack-md font-headline text-headline italic text-on-surface">
            The Grandeur of the Great House.
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant">
            There is a specific kind of silence that exists on the Crane Estate
            at dawn—a stillness that feels borrowed from another era. For Elena
            and Theo, this coastal manor wasn&apos;t just a venue; it was a
            character in their story. Their wedding was an intentional study in
            restraint and classicism, documented through a lens that values the
            quiet sigh of silk against stone over the loud, performative
            moments.
          </p>
        </FadeIn>
      </section>

      {/* Getting ready */}
      <Container className="mb-section-gap">
        <div className="grid grid-cols-12 items-end gap-gutter">
          <FadeIn className="col-span-12 md:col-span-7">
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="/images/gallery/getting-ready-shoes.jpg"
                alt="A detailed editorial close-up of a bride's ivory satin wedding shoes placed on a vintage marble fireplace mantle, in high-contrast black and white."
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover grayscale"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.15} className="col-span-12 md:col-span-5 md:pb-stack-lg">
            <h3 className="mb-stack-sm font-headline text-headline italic">
              The Quiet Hour.
            </h3>
            <p className="font-body text-on-surface-variant">
              The morning was spent in the west wing. No frantic movement, just
              the rhythmic click of heels and the scent of jasmine. Every detail
              was chosen with a sense of permanence—from the grandmother&apos;s
              pearls to the hand-pressed stationery.
            </p>
          </FadeIn>
        </div>
      </Container>

      {/* Full-bleed ceremony */}
      <FadeIn className="mb-section-gap" y={0}>
        <div className="relative h-[60vh] w-full overflow-hidden md:h-[819px]">
          <Image
            src="/images/gallery/ceremony-great-marsh.jpg"
            alt="A wide-angle, full-bleed photograph of a wedding ceremony on the expansive green Great Marsh of the estate, with a long aisle leading to an altar framed by the Atlantic Ocean."
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      {/* Portraits asymmetric grid */}
      <Container className="mb-section-gap">
        <div className="grid grid-cols-12 gap-gutter">
          <FadeIn className="col-span-12 md:col-span-5">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/images/gallery/groom-library-portrait.jpg"
                alt="A portrait of a groom in a classic black tuxedo, standing in a paneled library with warm, low lighting in a high-end fashion editorial style."
                fill
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
          <div className="col-span-12 flex flex-col justify-center md:col-span-6 md:col-start-7">
            <FadeIn delay={0.15} className="max-w-md">
              <h3 className="mb-stack-sm font-headline text-headline italic">
                A Timeless Composure.
              </h3>
              <p className="mb-stack-md font-body text-on-surface-variant">
                We took the portraits among the Roman ruins on the north side of
                the grounds. The wind from the coast played with Elena&apos;s
                veil, creating organic silhouettes against the rigid stone
                pillars. It was about capturing the tension between the fleeting
                moment and the enduring architecture.
              </p>
              <div className="relative aspect-[3/2] w-full overflow-hidden">
                <Image
                  src="/images/gallery/couple-archway-sunset.jpg"
                  alt="A cinematic 21:9 photograph of a bride and groom walking away through a stone archway, backlit by the setting sun with a hazy, ethereal glow."
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </Container>

      {/* Reception — tonal shift */}
      <section className="bg-primary-container px-margin-mobile py-section-gap text-on-primary md:px-margin-desktop">
        <div className="grid grid-cols-12 gap-gutter">
          <FadeIn className="col-span-12 self-center md:col-span-4">
            <h3 className="mb-stack-md font-headline text-headline italic text-on-primary">
              The Al Fresco Evening.
            </h3>
            <p className="font-body text-body-lg text-on-primary-container">
              Under a canopy of bistro lights and the emerging stars, the
              evening shifted from formal documentation to a celebration of
              life. Long banquet tables were draped in linen, punctuated by
              hundreds of tapered candles that flickered against the night air.
            </p>
          </FadeIn>
          <FadeIn delay={0.15} className="col-span-12 md:col-span-7 md:col-start-6">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src="/images/gallery/reception-terrace-night.jpg"
                alt="An atmospheric night-time wedding reception scene on a terrace overlooking the sea, with warm candle lighting on a long table and soft bokeh from string lights."
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Final cinematic shot */}
      <Container className="py-section-gap">
        <FadeIn>
          <div className="relative aspect-[21/9] w-full overflow-hidden border border-outline-variant">
            <Image
              src="/images/gallery/final-dance-hands.jpg"
              alt="A minimalist, fine-art wedding photograph showing the couple's intertwined hands as they dance, with low-key dramatic lighting in a strictly editorial style."
              fill
              sizes="100vw"
              className="object-cover"
            />
          </div>
        </FadeIn>
      </Container>

      {/* CTA */}
      <section className="flex flex-col items-center bg-surface px-margin-mobile py-section-gap text-center md:px-margin-desktop">
        <span className="label-caps mb-stack-sm text-on-surface-variant">
          Ready to tell your story?
        </span>
        <h2 className="mb-stack-lg font-headline text-display md:text-display-lg text-on-surface">
          Capturing your timeless legacy.
        </h2>
        <Button href="/inquire" variant="primary">
          Check Available Dates
        </Button>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Portfolio — Recent Weddings",
  description:
    "A selected archive of recent fine art weddings — from the Crane Estate to Tuscany, Amangiri and beyond.",
  alternates: { canonical: "/portfolio" },
};

const weddings = [
  {
    couple: "Elena & Theo",
    meta: "Crane Estate — September 2025",
    src: "/images/portfolio/elena-theo-balcony.jpg",
    alt: "A sophisticated black and white cinematic wedding portrait of a couple standing on a grand limestone balcony.",
    aspect: "aspect-[3/4]",
    href: "/portfolio/elena-theo",
  },
  {
    couple: "Sasha & Marcus",
    meta: "Private Villa, Tuscany — June 2024",
    src: "/images/portfolio/sasha-marcus-tuscany.jpg",
    alt: "A wide cinematic landscape photograph of a long reception table set in a wild, overgrown meadow at sunset.",
    aspect: "aspect-[16/9]",
  },
  {
    couple: "Isabella & Julian",
    meta: "Aman New York — December 2024",
    src: "/images/portfolio/isabella-julian-aman.jpg",
    alt: "A close-up, high-contrast shot of a bride's hands holding a minimalist bouquet of white calla lilies against deep evergreen.",
    aspect: "aspect-square",
  },
  {
    couple: "Clara & Ben",
    meta: "The Ned, London — October 2024",
    src: "/images/portfolio/clara-ben-the-ned.jpg",
    alt: "A grainy, film-inspired shot of a couple dancing in a dimly lit, historic ballroom with soft amber candlelight.",
    aspect: "aspect-[4/5]",
  },
  {
    couple: "Mila & Kai",
    meta: "Amangiri, Utah — May 2025",
    src: "/images/portfolio/mila-kai-amangiri.jpg",
    alt: "An editorial fashion-style photograph of a couple leaning against a vintage black Porsche in the desert at dusk.",
    aspect: "aspect-[3/2]",
  },
  {
    couple: "Sophie & Arlo",
    meta: "Post Ranch Inn — March 2025",
    src: "/images/portfolio/sophie-arlo-post-ranch.jpg",
    alt: "A minimalist architectural shot of a modern glass chapel nestled in a redwood forest with filtered sunlight.",
    aspect: "aspect-[3/4]",
  },
];

export default function PortfolioPage() {
  return (
    <Container className="pt-[140px]">
      {/* Header */}
      <header className="mb-section-gap max-w-4xl">
        <p className="label-caps mb-stack-sm text-on-primary-container">
          Archive 01—24
        </p>
        <h1 className="font-headline text-display-lg leading-none md:text-display-lg">
          The Fine Art of <br />
          <span className="italic">Honest Documentation.</span>
        </h1>
      </header>

      {/* Masonry grid */}
      <div className="columns-1 gap-gutter pb-section-gap md:columns-2 xl:columns-3">
        {weddings.map((w, i) => {
          const card = (
            <>
              <div className={`relative w-full overflow-hidden bg-surface-highest ${w.aspect}`}>
                <Image
                  src={w.src}
                  alt={w.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="flex items-end justify-between border-b border-outline-variant pb-stack-sm pt-stack-md">
                <div>
                  <h3 className="mb-1 font-headline text-2xl">{w.couple}</h3>
                  <p className="label-caps text-[10px] text-on-surface-variant">
                    {w.meta}
                  </p>
                </div>
                <ArrowUpRight className="h-5 w-5 text-outline" strokeWidth={1.5} />
              </div>
            </>
          );
          return (
            <FadeIn
              key={w.couple}
              delay={(i % 3) * 0.1}
              className="mb-stack-lg break-inside-avoid"
            >
              {w.href ? (
                <Link href={w.href} className="group block cursor-pointer">
                  {card}
                </Link>
              ) : (
                <div className="group block">{card}</div>
              )}
            </FadeIn>
          );
        })}
      </div>

      {/* CTA */}
      <section className="flex flex-col items-center border-t border-outline-variant py-section-gap text-center">
        <h2 className="mb-stack-lg font-headline text-display md:text-display-lg">
          Capturing your <br />
          <span className="italic">legacy in frames.</span>
        </h2>
        <p className="mb-stack-lg max-w-xl font-body text-body-lg text-on-surface-variant">
          We take on a limited number of commissions each year to ensure every
          story receives our undivided creative focus.
        </p>
        <Button href="/inquire" variant="evergreen">
          Check Available Dates
        </Button>
      </section>
    </Container>
  );
}

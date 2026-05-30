import type { Metadata } from "next";
import Image from "next/image";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: "Investment — Pricing & Packages",
  description:
    "Cinematic preservation for the beginning of your legacy. Three collections — Elopement, Full Day, and Heirloom.",
  alternates: { canonical: "/investment" },
};

const collections = [
  {
    label: "Collection I",
    name: "Elopement",
    src: "/images/investment/elopement-cliffside.jpg",
    alt: "A cinematic wide-angle shot of a couple standing on a rugged, misty cliffside at dawn in elegant minimalist wedding attire.",
    desc: "For those who seek intimacy over spectacle. A focused documentation of your private vows in a location of your choice.",
    features: ["4 Hours of Coverage", "Online Gallery Delivery", "Travel within State"],
    price: "Starting at $3,500",
    featured: false,
  },
  {
    label: "Collection II",
    name: "Full Day",
    src: "/images/investment/fullday-reception-bw.jpg",
    alt: "A high-contrast black and white editorial photograph of a bride and groom laughing together during an outdoor reception.",
    desc: "Our standard for complete storytelling. From the anticipation of morning light to the final dance under the stars.",
    features: [
      "10 Hours of Coverage",
      "Second Photographer",
      "Engagement Session",
      "Print Credit ($200)",
    ],
    price: "Starting at $6,200",
    featured: true,
  },
  {
    label: "Collection III",
    name: "Heirloom",
    src: "/images/investment/heirloom-album.jpg",
    alt: "A close-up, artistic shot of a hand-crafted leather-bound wedding album on a dark mahogany table next to a glass of champagne.",
    desc: "The ultimate documentation experience. Includes multi-day coverage and high-end physical preservation.",
    features: [
      "Unlimited Coverage",
      "Multi-day Documentation",
      "Large Heirloom Album",
      "Rehearsal Dinner Coverage",
    ],
    price: "Starting at $9,800",
    featured: false,
  },
];

export default function InvestmentPage() {
  return (
    <>
      {/* Hero */}
      <Container className="mb-section-gap grid grid-cols-12 gap-gutter pt-[120px]">
        <FadeIn className="col-span-12 md:col-span-8">
          <span className="label-caps mb-stack-sm block text-on-surface-variant">
            The Investment
          </span>
          <h1 className="mb-stack-md max-w-4xl font-headline text-display md:text-display-lg">
            Art is the only documentation that outlives the event.
          </h1>
          <p className="max-w-2xl font-body text-body-lg text-on-surface-variant">
            We believe in cinematic preservation—capturing the quiet,
            atmospheric, and unscripted moments that define the beginning of
            your legacy.
          </p>
        </FadeIn>
      </Container>

      {/* Pricing grid */}
      <Container className="mb-section-gap">
        <div className="grid grid-cols-1 items-start gap-y-stack-lg md:grid-cols-3 md:gap-x-gutter">
          {collections.map((c, i) => (
            <FadeIn
              key={c.name}
              delay={i * 0.1}
              className={`group relative ${c.featured ? "md:mt-0" : "md:mt-24"}`}
            >
              {c.featured && (
                <div className="absolute -top-12 right-0 z-10 bg-on-tertiary-container px-4 py-1">
                  <span className="label-caps text-[10px] text-white">
                    Most Booked
                  </span>
                </div>
              )}
              <div className="relative mb-stack-md aspect-[3/4] w-full overflow-hidden border border-black/5">
                <Image
                  src={c.src}
                  alt={c.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div
                className={`pt-stack-sm ${c.featured ? "border-t border-on-surface" : "border-t border-outline"}`}
              >
                <span className="label-caps text-on-surface-variant">
                  {c.label}
                </span>
                <h2 className="mb-4 mt-2 font-headline text-headline italic">
                  {c.name}
                </h2>
                <p className="mb-6 font-body text-on-surface-variant">{c.desc}</p>
                <ul className="mb-8 space-y-2">
                  {c.features.map((f) => (
                    <li
                      key={f}
                      className="label-caps flex items-center text-[10px]"
                    >
                      <Check className="mr-2 h-4 w-4" strokeWidth={1.5} />
                      {f}
                    </li>
                  ))}
                </ul>
                <p className="label-caps text-on-tertiary-container">{c.price}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </Container>

      {/* Tactility intermission */}
      <section className="relative mb-section-gap flex h-[80vh] items-center justify-center overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="/images/investment/intermission-dancing.jpg"
            alt="A blurry, abstract motion-shot of a couple dancing in the distance during a twilight garden party, with string lights overhead like floating embers."
            fill
            sizes="100vw"
            className="object-cover grayscale"
          />
        </div>
        <FadeIn className="relative z-10 px-margin-mobile text-center">
          <p className="label-caps mb-stack-sm text-on-primary/60">
            A Statement on Tactility
          </p>
          <h2 className="mx-auto max-w-4xl font-headline text-display md:text-display-lg italic text-on-primary">
            Digitally captured, physically preserved.
          </h2>
        </FadeIn>
      </section>

      {/* Final CTA */}
      <Container className="mb-section-gap text-center">
        <h3 className="mb-stack-lg font-headline text-headline italic">
          Ready to tell your story?
        </h3>
        <div className="flex flex-col items-center justify-center gap-gutter md:flex-row">
          <Button href="/inquire" variant="primary" className="w-full md:w-auto">
            Start Inquiring
          </Button>
          <Button href="/inquire" variant="outline" className="w-full md:w-auto">
            Download PDF Guide
          </Button>
        </div>
      </Container>
    </>
  );
}

import { cn } from "@/lib/cn";
import { Container } from "./Container";

type Tone = "bone" | "evergreen" | "evergreen-container" | "surface-low";

const tones: Record<Tone, string> = {
  bone: "bg-surface text-on-surface",
  evergreen: "bg-primary text-on-primary",
  "evergreen-container": "bg-primary-container text-on-primary",
  "surface-low": "bg-surface-low text-on-surface",
};

/**
 * A full-bleed section with the editorial vertical rhythm (section-gap) and an
 * inner Container for horizontal margins. Tone switches the tonal layer
 * (Bone ↔ Evergreen) used for depth instead of shadows.
 */
export function Section({
  tone = "bone",
  className,
  containerClassName,
  bleed = false,
  children,
}: {
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  /** When true, skips the inner Container (for full-bleed imagery). */
  bleed?: boolean;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("py-section-gap", tones[tone], className)}>
      {bleed ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

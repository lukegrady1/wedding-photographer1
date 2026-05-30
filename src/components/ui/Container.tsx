import { cn } from "@/lib/cn";

/** Horizontal page padding matching the Stitch margins (24px mobile / 80px desktop). */
export function Container({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("px-margin-mobile md:px-margin-desktop", className)}>
      {children}
    </div>
  );
}

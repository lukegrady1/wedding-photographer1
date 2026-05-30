"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll while the mobile drawer is open.
  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 z-50 w-full max-w-full border-b transition-colors duration-300",
          "flex items-center justify-between px-margin-mobile md:px-margin-desktop py-stack-sm",
          scrolled
            ? "bg-surface border-outline-variant"
            : "bg-surface/80 backdrop-blur-md border-outline-variant/60"
        )}
      >
        {/* Left: primary nav (desktop) */}
        <div className="flex flex-1 items-center justify-start">
          <div className="hidden md:flex items-center gap-8 lg:gap-gutter">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "label-caps transition-colors duration-300 border-b",
                  isActive(item.href)
                    ? "text-on-surface border-on-surface"
                    : "text-on-surface-variant border-transparent hover:text-on-surface"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Center: wordmark */}
        <div className="flex-none text-center">
          <Link
            href="/"
            className="font-headline text-[clamp(20px,5vw,28px)] tracking-tight text-on-surface"
          >
            {siteConfig.businessName.toUpperCase()}
          </Link>
        </div>

        {/* Right: inquire + mobile toggle */}
        <div className="flex flex-1 items-center justify-end gap-gutter">
          <Link
            href="/inquire"
            className={cn(
              "label-caps hidden sm:inline-block border-b pb-1 transition-all duration-300",
              isActive("/inquire")
                ? "text-on-surface border-on-surface"
                : "text-on-surface border-transparent hover:border-on-surface"
            )}
          >
            Inquire
          </Link>
          <button
            type="button"
            aria-label="Open menu"
            className="md:hidden text-on-surface"
            onClick={() => setMenuOpen(true)}
          >
            <Menu className="h-6 w-6" strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-[60] flex flex-col items-center justify-center gap-stack-md bg-primary transition-transform duration-500 md:hidden",
          menuOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <button
          type="button"
          aria-label="Close menu"
          className="absolute right-margin-mobile top-8 text-on-primary"
          onClick={() => setMenuOpen(false)}
        >
          <X className="h-8 w-8" strokeWidth={1.5} />
        </button>
        <div className="mb-stack-lg text-center">
          <p className="font-headline text-headline text-on-primary">Navigation</p>
          <p className="label-caps mt-2 text-on-primary-container">
            Fine Art Documentation
          </p>
        </div>
        {siteConfig.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setMenuOpen(false)}
            className="font-headline text-headline text-on-primary transition-all hover:italic"
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/inquire"
          onClick={() => setMenuOpen(false)}
          className="font-headline text-headline italic text-on-tertiary-container transition-all hover:italic"
        >
          Inquire
        </Link>
        <Link
          href="/inquire"
          onClick={() => setMenuOpen(false)}
          className="label-caps mt-stack-lg border border-on-primary px-10 py-4 text-on-primary"
        >
          Check Available Dates
        </Link>
      </div>
    </>
  );
}

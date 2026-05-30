import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export function Footer() {
  return (
    <footer className="w-full border-t border-primary-container bg-primary text-on-primary">
      <div className="grid grid-cols-1 gap-gutter px-margin-mobile md:px-margin-desktop py-section-gap md:grid-cols-3">
        {/* Brand */}
        <div className="flex flex-col space-y-stack-sm">
          <span className="label-caps text-on-primary">
            {siteConfig.legalName}
          </span>
          <p className="max-w-xs text-on-primary-fixed-variant">
            Documenting the quiet moments and the loud ones. Fine art wedding
            photography for the modern couple.
          </p>
          <p className="label-caps pt-stack-sm text-on-primary-container">
            {siteConfig.locationNote} · {siteConfig.serviceArea}
          </p>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 gap-4">
          <ul className="flex flex-col space-y-2">
            {siteConfig.footerExplore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-on-primary-fixed-variant transition-colors hover:text-on-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul className="flex flex-col space-y-2">
            {siteConfig.footerMore.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-on-primary-fixed-variant transition-colors hover:text-on-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow + contact */}
        <div className="flex flex-col space-y-stack-sm md:items-end">
          <span className="label-caps text-on-primary">Follow Along</span>
          <div className="flex space-x-4">
            <a
              href={siteConfig.social.instagram}
              className="text-on-primary-fixed-variant transition-colors hover:text-on-primary"
            >
              Instagram
            </a>
            <a
              href={siteConfig.social.pinterest}
              className="text-on-primary-fixed-variant transition-colors hover:text-on-primary"
            >
              Pinterest
            </a>
          </div>
          <a
            href={siteConfig.emailHref}
            className="text-on-primary-fixed-variant transition-colors hover:text-on-primary md:text-right"
          >
            {siteConfig.email}
          </a>
          <p className="mt-stack-lg text-xs text-on-primary-fixed-variant md:text-right">
            © {siteConfig.copyrightYear} {siteConfig.legalName}. All Rights
            Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

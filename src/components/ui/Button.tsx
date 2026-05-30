import Link from "next/link";
import { cn } from "@/lib/cn";

type Variant = "primary" | "evergreen" | "outline" | "outlineLight";

const base =
  "label-caps inline-flex items-center justify-center gap-2 transition-all duration-300 select-none";

const variants: Record<Variant, string> = {
  // Amber Spark fill — the headline call to action
  primary: "bg-accent text-on-primary hover:scale-[1.02]",
  // Solid evergreen
  evergreen: "bg-primary text-on-primary hover:opacity-90",
  // 1px border on a light (bone) surface
  outline:
    "border border-on-surface text-on-surface hover:bg-on-surface hover:text-surface",
  // 1px border on a dark (evergreen) surface
  outlineLight:
    "border border-on-primary text-on-primary hover:bg-on-primary hover:text-primary",
};

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
};

type ButtonAsLink = CommonProps & {
  href: string;
} & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">;

type ButtonAsButton = CommonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const { variant = "primary", className, children } = props;
  const classes = cn(base, "px-10 py-5", variants[variant], className);

  if (props.href !== undefined) {
    const { href, variant: _v, className: _c, children: _ch, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...rest } = props;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}

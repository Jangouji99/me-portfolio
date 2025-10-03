"use client";
import * as React from "react";
import Link from "next/link";

type Size = "sm" | "md" | "lg";
type Radius = "pill" | "2xl" | "xl" | "lg" | "md" | "sm";

type BaseProps = {
  label?: string;
  size?: Size;
  radius?: Radius;
  variant?: "white" | "primary" | "secondary" | "accent" | "dark" | "outline";
  bgClass?: string;
  textClass?: string;
  borderClass?: string;
  dotClass?: string;
  className?: string;
  children?: React.ReactNode;
};

type ButtonProps = BaseProps & React.ButtonHTMLAttributes<HTMLButtonElement> & {
  href?: undefined; // No href for button
};

type LinkProps = BaseProps & React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string; // href exists for Link
};

type Props = ButtonProps | LinkProps;

const Button = React.forwardRef<HTMLButtonElement | HTMLAnchorElement, Props>(
  ({ href, label = "Let's talk", children, size = "md", radius = "pill", variant = "white", bgClass, textClass, borderClass, dotClass, className = "", ...rest }, ref) => {
    const sizes: Record<Size, { padX: string; padY: string; text: string; dot: string }> = {
      sm: { padX: "px-3", padY: "py-1.5", text: "text-[14px]", dot: "h-[6px] w-[6px]" },
      md: { padX: "px-4", padY: "py-2", text: "text-[15px]", dot: "h-[8px] w-[8px]" },
      lg: { padX: "px-5", padY: "py-3.5", text: "text-[16px]", dot: "h-[9px] w-[9px]" },
    };

    const radii: Record<Radius, string> = {
      pill: "rounded-full",
      "2xl": "rounded-2xl",
      xl: "rounded-xl",
      lg: "rounded-lg",
      md: "rounded-md",
      sm: "rounded",
    };

    const variants = {
      white: { bg: "bg-white", text: "text-black", border: "border-none", dot: "bg-primary" },
      primary: { bg: "bg-primary", text: "text-white", border: "border-transparent", dot: "bg-white" },
      secondary: { bg: "bg-secondary", text: "text-white", border: "border-transparent", dot: "bg-white" },
      accent: { bg: "bg-accent", text: "text-black/90", border: "border-transparent", dot: "bg-primary" },
      dark: { bg: "bg-neutral-900", text: "text-white", border: "border-neutral-800", dot: "bg-primary" },
      outline: { bg: "bg-transparent", text: "text-black/90", border: "border-black/15", dot: "bg-primary" },
    } as const;

    const v = variants[variant];

    const classes = [
      "group inline-flex items-center gap-2 border cursor-pointer",
      "transition-all duration-300 transform-gpu",
      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--primary)]/40",
      "disabled:opacity-50 disabled:cursor-not-allowed",
      radii[radius],
      bgClass ?? v.bg,
      textClass ?? v.text,
      borderClass ?? v.border,
      sizes[size].padX,
      sizes[size].padY,
      className,
    ].join(" ");

    const content = (
      <>
        <span
          className="inline-grid grid-rows-1 grid-cols-1 h-[1em] overflow-hidden select-none"
          style={{ lineHeight: 1 }}
        >
          <span
            className={[
              "row-start-1 col-start-1",
              sizes[size].text,
              "leading-none font-medium",
              "transition-transform duration-300 ease-out will-change-transform",
              "translate-y-0",
              "group-hover:-translate-y-full group-hover:-rotate-2",
              "motion-reduce:transition-none motion-reduce:transform-none",
            ].join(" ")}
          >
            {children ?? label}
          </span>
          <span
            aria-hidden
            className={[
              "row-start-1 col-start-1",
              sizes[size].text,
              "leading-none font-medium",
              "transition-transform duration-300 ease-out will-change-transform",
              "translate-y-full",
              "group-hover:translate-y-0 group-hover:-rotate-2",
              "motion-reduce:transition-none motion-reduce:transform-none",
            ].join(" ")}
          >
            {children ?? label}
          </span>
        </span>

        <span
          aria-hidden
          className={[
            "rounded-full transition-transform duration-300 group-hover:scale-125",
            sizes[size].dot,
            dotClass ?? v.dot,
          ].join(" ")}
        />
      </>
    );

    if (href) {
      const { onClick, ...anchorRest } = rest as React.AnchorHTMLAttributes<HTMLAnchorElement>;
      return (
        <Link href={href} ref={ref as React.Ref<HTMLAnchorElement>} className={classes} {...anchorRest} onClick={onClick}>
          {content}
        </Link>
      );
    }

    return (
      <button ref={ref as React.Ref<HTMLButtonElement>} className={classes} {...(rest as React.ButtonHTMLAttributes<HTMLButtonElement>)}>
        {content}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;

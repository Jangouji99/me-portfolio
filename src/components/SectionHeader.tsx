import * as React from "react";

type Align = "left" | "center";

type ClassNames = Partial<{
  root: string;
  row: string;
  dot: string;
  eyebrow: string;
  title: string;
}>;

export type SectionHeaderProps = {
  eyebrow?: React.ReactNode;
  title?: React.ReactNode;
  align?: Align;
  className?: string;
  dotClassName?: string;
  classNames?: ClassNames;
  as?: React.ElementType;
  eyebrowAs?: React.ElementType;
};

const cn = (...v: Array<string | undefined | null | false>) =>
  v.filter(Boolean).join(" ");

export default function SectionHeader({
  eyebrow = "About",
  title = "Studio",
  align = "left",
  className,
  dotClassName = "bg-orange-500",
  classNames,
  as: TitleTag = "h2",
  eyebrowAs: EyebrowTag = "span",
}: SectionHeaderProps) {
  const textAlign = align === "center" ? "text-center" : "text-left";
  const rowJustify = align === "center" ? "justify-center" : "justify-start";

  return (
    <header className={cn("w-full", textAlign, classNames?.root, className)}>
      <div className={cn("flex items-center gap-2", rowJustify, classNames?.row)}>
        <span
          aria-hidden="true"
          className={cn("h-2 w-2 rounded-full", classNames?.dot || dotClassName)}
        />
        <EyebrowTag
          className={cn("text-sm md:text-base font-medium tracking-tight text-slate-800", classNames?.eyebrow)}
        >
          {eyebrow}
        </EyebrowTag>
      </div>

      <TitleTag
        className={cn(
          "mt-2 font-medium -tracking-wide text-black whitespace-pre-line",
          "text-4xl sm:text-5xl md:text-[4.5rem]",
          classNames?.title
        )}
      >
        {title}
      </TitleTag>
    </header>
  );
}

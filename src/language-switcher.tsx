import type { ComponentType, ComponentPropsWithRef } from "react";
import { SegmentGroup } from "./segment-group.js";

type LanguageSwitcherProps = {
  lang: "zh" | "en";
  hrefs: Record<"zh" | "en", string>;
  className?: string;
  choiceClassName?: string;
  linkComponent?: "a" | ComponentType<ComponentPropsWithRef<"a"> & { href: string }>;
};

export function LanguageSwitcher({
  lang,
  hrefs,
  className,
  choiceClassName = "",
  linkComponent: Link = "a",
}: LanguageSwitcherProps) {
  return (
    <SegmentGroup
      label={lang === "zh" ? "语言" : "Language"}
      count={2}
      selectedIndex={lang === "zh" ? 0 : 1}
      className={className}
    >
      {(["zh", "en"] as const).map((item) => (
        <Link
          key={item}
          href={hrefs[item]}
          aria-current={lang === item ? "page" : undefined}
          className={`lkz-segment-choice ${choiceClassName}`.trim()}
        >
          {item === "zh" ? "中文" : "EN"}
        </Link>
      ))}
    </SegmentGroup>
  );
}

import Image from "next/image";
import { profile } from "@/data";

/**
 * Social icon rails using free line icons downloaded from IconScout.
 * Assets: public/images/social/*.png
 * Dark mode inverts the black line art so it stays clearly visible.
 */
type RailItem = {
  name: string;
  href: string;
  src: string;
  dot?: boolean;
};

const codingItems: RailItem[] = [
  { name: "Codeforces", href: profile.socials.codeforces, src: "/images/social/code-forces.png" },
  { name: "CodeChef", href: profile.socials.codechef, src: "/images/social/code-chef.png", dot: true },
  { name: "LeetCode", href: profile.socials.leetcode, src: "/images/social/leetcode.png" },
  { name: "AtCoder", href: profile.socials.atcoder, src: "/images/social/at-coder.png", dot: true },
  { name: "GitHub", href: profile.socials.github, src: "/images/social/github.png" },
];

function RailIcon({ item, vertical }: { item: RailItem; vertical: boolean }) {
  return (
    <a
      href={item.href}
      target="_blank"
      rel="noreferrer"
      title={item.name}
      aria-label={item.name}
      className="group relative flex size-9 shrink-0 items-center justify-center text-muted-foreground/70 transition-all duration-300 hover:scale-110 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
    >
      <span className="flex size-8 items-center justify-center rounded-lg border border-current/40 bg-background/40">
        <Image
          src={item.src}
          alt=""
          width={20}
          height={20}
          className="size-5 object-contain opacity-80 transition-opacity group-hover:opacity-100 dark:invert"
        />
      </span>
      {item.dot ? (
        <span className="absolute right-0 top-0.5 size-1.5 rounded-full bg-emerald-400/90 shadow-[0_0_6px_rgba(52,211,153,0.6)]" />
      ) : null}
      <span
        className={`pointer-events-none absolute z-10 whitespace-nowrap rounded-md border border-border bg-background px-2 py-1 text-[10px] font-medium text-foreground opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 ${
          vertical
            ? "right-full top-1/2 mr-2 -translate-y-1/2"
            : "bottom-full left-1/2 mb-2 -translate-x-1/2"
        }`}
      >
        {item.name}
      </span>
    </a>
  );
}

export function SocialRail({
  items,
  label,
  orientation = "vertical",
  className = "",
}: {
  items: RailItem[];
  label: string;
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  const vertical = orientation === "vertical";

  return (
    <div
      className={`flex items-center ${vertical ? "flex-col gap-4" : "flex-row gap-3"} ${className}`}
      aria-label={label}
    >
      <span
        className={
          vertical
            ? "h-8 w-px bg-gradient-to-b from-transparent to-border"
            : "h-px w-8 bg-gradient-to-r from-transparent to-border"
        }
      />
      {items.map((item) => <RailIcon key={item.name} item={item} vertical={vertical} />)}
      <span
        className={
          vertical
            ? "h-10 w-px bg-gradient-to-t from-transparent to-border"
            : "h-px w-8 bg-gradient-to-l from-transparent to-border"
        }
      />
    </div>
  );
}

export function CodingLinks({
  orientation = "vertical",
  className = "",
}: {
  orientation?: "vertical" | "horizontal";
  className?: string;
}) {
  return <SocialRail items={codingItems} label="Coding platforms" orientation={orientation} className={className} />;
}



import Image from "next/image";
import Link from "next/link";

/**
 * Vortex Tours brand artwork, all in /public/Images/brand:
 *
 *  - lockup: emblem + "Vortex Tours" wordmark (960×403, transparent).
 *  - emblem: the square compass-and-peaks mark on its own (512×512, transparent).
 *
 * `light` is the silver-and-gold artwork, for dark or photographic
 * backgrounds; `dark` is the navy-and-gold artwork, for cream ones.
 */
export type LogoTone = "light" | "dark";

const LOCKUP: Record<LogoTone, string> = {
  light: "/Images/brand/vortextours-lockup-light.png",
  dark: "/Images/brand/vortextours-lockup-dark.png",
};
const LOCKUP_WIDTH = 960;
const LOCKUP_HEIGHT = 403;

const EMBLEM: Record<LogoTone, string> = {
  light: "/Images/brand/vortextours-emblem.png",
  dark: "/Images/brand/vortextours-emblem-dark.png",
};

/**
 * Small inline accent for use next to text or inside a decorative ring —
 * the emblem from the company logo, without the wordmark.
 */
export function LogoIcon({
  className = "h-5 w-6",
  sizes = "48px",
  quality,
  tone = "dark",
}: {
  className?: string;
  /** Hint for the rendered width — raise it when the icon is shown larger than ~48px so a sharper source is picked. */
  sizes?: string;
  quality?: number;
  tone?: LogoTone;
}) {
  return (
    <span className={`relative inline-block shrink-0 ${className}`}>
      <Image src={EMBLEM[tone]} alt="" aria-hidden fill sizes={sizes} quality={quality} className="object-contain" />
    </span>
  );
}

export function Logo({
  className = "",
  compact = false,
  tone = "light",
}: {
  className?: string;
  /** Smaller mark for the scrolled header, so the bar doesn't grow taller than it needs to. */
  compact?: boolean;
  tone?: LogoTone;
}) {
  // The lockup is a wide (960:403) image, so it is sized by width and its
  // height follows from the image's own ratio — it never stretches.
  const width = compact ? "w-[7.5rem] sm:w-[8.25rem]" : "w-[8.5rem] sm:w-[10rem]";
  const image = "block h-auto w-full transition-opacity duration-300";

  return (
    <Link
      href="/"
      aria-label="Vortex Tours — home"
      className={`group relative inline-block shrink-0 transition-[width] duration-300 ${width} ${className}`}
    >
      {/* Both tones are stacked and cross-faded, so the switch when the header
          turns solid on scroll never waits on an image load. Only the visible
          one carries the alt text. */}
      <span className="relative block transition-transform duration-300 group-hover:scale-105">
        <Image
          src={LOCKUP.light}
          alt={tone === "light" ? "Vortex Tours" : ""}
          aria-hidden={tone !== "light"}
          width={LOCKUP_WIDTH}
          height={LOCKUP_HEIGHT}
          priority
          quality={90}
          sizes="160px"
          className={`${image} drop-shadow-[0_0.125rem_0.5rem_rgba(0,0,0,0.45)] ${
            tone === "light" ? "opacity-100" : "opacity-0"
          }`}
        />
        <Image
          src={LOCKUP.dark}
          alt={tone === "dark" ? "Vortex Tours" : ""}
          aria-hidden={tone !== "dark"}
          width={LOCKUP_WIDTH}
          height={LOCKUP_HEIGHT}
          quality={90}
          sizes="160px"
          className={`${image} absolute inset-0 ${tone === "dark" ? "opacity-100" : "opacity-0"}`}
        />
      </span>
    </Link>
  );
}

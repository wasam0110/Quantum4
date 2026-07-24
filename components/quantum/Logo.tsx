/**
 * Quantum4 logo linking back to the top of the page.
 * Image is served from /public/quantum-logo.png.
 * Server component — no hooks needed.
 */
interface LogoProps {
  size?: "sm" | "md";
}

export function Logo({ size = "md" }: LogoProps) {
  const heightClass = size === "sm" ? "h-7" : "h-9";

  return (
    <a href="#top" className="inline-flex select-none items-center" aria-label="Quantum4">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/quantum-logo.png"
        alt="Quantum4"
        className="h-13 w-auto"
        draggable={false}
      />
    </a>
  );
}

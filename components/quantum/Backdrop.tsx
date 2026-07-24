/**
 * Full-viewport fixed backdrop with radial gradients + noise overlay.
 * Server component — no hooks needed.
 */
export function Backdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* Deep space gradient base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(1200px 800px at 50% -20%, #0a0416 0%, transparent 70%), radial-gradient(1000px 700px at 50% 120%, #030815 0%, transparent 65%), #020309",
        }}
      />

      {/* Purple glow — top right */}
      <div
        className="absolute -top-56 -right-56 h-[560px] w-[560px] rounded-full"
        style={{ background: "#3b1a6b", filter: "blur(160px)", opacity: 0.35 }}
      />

      {/* Blue glow — bottom left */}
      <div
        className="absolute -bottom-56 -left-56 h-[560px] w-[560px] rounded-full"
        style={{ background: "#0b3a5c", filter: "blur(160px)", opacity: 0.3 }}
      />

      {/* Noise texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%25' height='100%25' filter='url(%23n)'/></svg>\")",
          mixBlendMode: "overlay",
        }}
      />
    </div>
  );
}

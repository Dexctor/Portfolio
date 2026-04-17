"use client";

export default function Lamp() {
  return (
    <div className="relative flex w-full items-center justify-center overflow-hidden">
      <div
        aria-hidden
        className="absolute top-0 h-40 w-[600px] max-w-full"
        style={{
          background:
            "radial-gradient(ellipse at top, rgba(200,169,126,0.25), rgba(200,169,126,0.08) 30%, transparent 60%)",
          filter: "blur(20px)",
          animation: "lamp-pulse 4s ease-in-out infinite",
        }}
      />
      <div
        aria-hidden
        className="absolute top-0 h-px w-[320px] max-w-[60vw]"
        style={{
          background:
            "linear-gradient(90deg, transparent, var(--accent), transparent)",
        }}
      />
    </div>
  );
}

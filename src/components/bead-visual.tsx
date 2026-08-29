import { cn } from "@/lib/utils";

export function BeadVisual({
  faces = 5,
  className,
  size = 220,
  label,
}: {
  faces?: number;
  className?: string;
  size?: number;
  label?: string;
}) {
  const n = Math.max(1, Math.min(faces, 21));
  const lines = Array.from({ length: n }, (_, i) => {
    const t = n === 1 ? 0 : (i / (n - 1) - 0.5) * 1.35;
    const x1 = 50 + t * 28;
    const x2 = 50 + t * 18;
    return { x1, x2, i };
  });
  return (
    <div className={cn("relative grid place-items-center", className)} style={{ width: size, height: size }}>
      <div
        className="absolute inset-[8%] rounded-full opacity-70 blur-2xl"
        style={{ background: "radial-gradient(circle, rgba(201,162,39,0.35), transparent 70%)" }}
      />
      <svg viewBox="0 0 100 100" width={size} height={size} aria-hidden className="relative drop-shadow-2xl">
        <defs>
          <radialGradient id="beadFill" cx="38%" cy="32%" r="70%">
            <stop offset="0%" stopColor="#6b3a16" />
            <stop offset="45%" stopColor="#4a240c" />
            <stop offset="100%" stopColor="#1a0c04" />
          </radialGradient>
        </defs>
        <ellipse cx="50" cy="52" rx="38" ry="40" fill="url(#beadFill)" />
        <ellipse cx="42" cy="38" rx="14" ry="10" fill="rgba(228,228,204,0.12)" />
        {lines.map((l) => (
          <path
            key={l.i}
            d={`M ${l.x1} 16 Q ${l.x2} 50 ${l.x1} 86`}
            fill="none"
            stroke="#c9a227"
            strokeOpacity="0.55"
            strokeWidth="1.4"
          />
        ))}
        <ellipse cx="50" cy="52" rx="38" ry="40" fill="none" stroke="#d4af37" strokeOpacity="0.35" strokeWidth="0.6" />
      </svg>
      {label ? (
        <span className="absolute bottom-2 text-[10px] uppercase tracking-[0.2em] text-gold">{label}</span>
      ) : null}
    </div>
  );
}

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function VideoBackground({
  src,
  poster,
  mobileImage,
  enabled = true,
  className,
  overlayClassName,
}: {
  src?: string | null;
  poster?: string | null;
  mobileImage?: string | null;
  enabled?: boolean;
  className?: string;
  overlayClassName?: string;
}) {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const apply = () => setIsMobile(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  const fallback = mobileImage || poster || "/images/himalaya.jpg";
  const showVideo = Boolean(enabled && src && !isMobile);

  return (
    <div className={cn("absolute inset-0 overflow-hidden bg-obsidian", className)}>
      {showVideo ? (
        <video
          className="h-full w-full object-cover"
          autoPlay
          muted
          loop
          playsInline
          poster={poster || fallback}
          preload="metadata"
        >
          <source src={src!} />
        </video>
      ) : (
        <img src={isMobile ? fallback : poster || fallback} alt="" className="h-full w-full object-cover" />
      )}
      <div className={cn("absolute inset-0 bg-obsidian/55", overlayClassName)} />
    </div>
  );
}

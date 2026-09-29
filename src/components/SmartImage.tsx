import { ImageIcon } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function SmartImage({ src, alt, className, priority = false }: { src: string; alt: string; className?: string; priority?: boolean }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  return <div className={cn("smart-image", className)}>
    {!failed ? <img src={src} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} onLoad={() => setLoaded(true)} onError={() => setFailed(true)} className={cn("smart-image__media", loaded && "is-loaded")} /> : <div className="smart-image__fallback" role="img" aria-label={alt}><ImageIcon aria-hidden="true" /><span>Image indisponible</span></div>}
  </div>;
}

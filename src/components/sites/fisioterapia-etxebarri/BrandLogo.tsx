import Image from "next/image";
import { SITE_INFO } from "@/data/site-content";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "light" | "dark";
  className?: string;
}

export function BrandLogo({ variant = "light", className }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className={cn("inline-flex items-center gap-3", className)}>
      <Image
        src={SITE_INFO.assets.logoEmblem}
        alt=""
        width={48}
        height={64}
        className={cn(
          "h-11 w-auto shrink-0 object-contain sm:h-12",
          isDark && "brightness-110"
        )}
        priority
      />
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-[10px] font-medium tracking-[0.02em] sm:text-[11px]",
            isDark ? "text-[#d9e4cc]" : "text-[#2c3329]"
          )}
        >
          Centro de Fisioterapia y Rehabilitación
        </span>
        <span
          className={cn(
            "mt-0.5 font-display text-[17px] font-bold tracking-[0.22em] sm:text-[19px]",
            isDark ? "text-[#9be12c]" : "text-[#6ea815]"
          )}
        >
          ETXEBARRI
        </span>
        <span
          className={cn(
            "mt-0.5 text-[9.5px] font-normal tracking-[0.015em] sm:text-[10px]",
            isDark ? "text-[#b6c4a8]" : "text-[#4c5548]"
          )}
        >
          Fisioterapia eta Errehabilitazio Zentroa
        </span>
      </div>
    </div>
  );
}

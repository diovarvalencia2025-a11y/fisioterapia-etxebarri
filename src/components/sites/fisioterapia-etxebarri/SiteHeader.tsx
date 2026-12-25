"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  Check,
  Mail,
  MapPin,
  Menu,
  Phone,
  Share2,
  X,
} from "lucide-react";
import { NAV_LINKS, SITE_INFO } from "@/data/site-content";
import { cn } from "@/lib/utils";
import { BrandLogo } from "./BrandLogo";
import { NavLinksBar } from "./NavLinksBar";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const isHome = pathname === "/";

  async function handleShare() {
    const shareData = {
      title: SITE_INFO.fullName,
      text: "Centro de Fisioterapia y Rehabilitación en Etxebarri",
      url: window.location.href,
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // User cancelled or unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure
    }
  }

  return (
    <header
      className={cn(
        "bg-white",
        isHome
          ? "relative z-20"
          : "sticky top-0 z-40 border-b border-[#e2e8db] bg-white/95 backdrop-blur-md"
      )}
    >
      <div
        className={cn(
          "mx-auto flex items-center justify-between gap-4 px-5 sm:px-8",
          isHome ? "h-[78px] w-full lg:h-[96px] lg:px-10" : "h-[78px] max-w-[1320px]"
        )}
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6ea815]"
          aria-label="Inicio - Fisioterapia y Rehabilitación Etxebarri"
        >
          <BrandLogo variant="light" />
        </Link>

        {/* Mathematically centered nav inside the open white gap (clears pop-out head cleanly on home) */}
        <div
          className={cn(
            "hidden flex-1 justify-center md:flex",
            isHome && "lg:pr-[280px] xl:pr-[295px]"
          )}
        >
          <NavLinksBar />
        </div>

        {/* Right utility actions */}
        {isHome ? (
          <div className="hidden shrink-0 flex-col items-end gap-1.5 lg:flex">
            <div className="flex items-baseline gap-2">
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#505b53]">
                Llámenos
              </span>
              <a
                href={SITE_INFO.phoneHref}
                className="text-[15px] font-bold tabular-nums text-[#161d18] transition-colors hover:text-[#4f7d0b]"
              >
                {SITE_INFO.phone}
              </a>
            </div>
            <QuickActionButtons copied={copied} onShare={handleShare} />
          </div>
        ) : (
          <div className="hidden items-center gap-3 lg:flex">
            <div className="flex flex-col items-end pr-2">
              <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-[#505b53]">
                Llámenos
              </span>
              <a
                href={SITE_INFO.phoneHref}
                className="text-[15px] font-bold tabular-nums text-[#161d18] transition-colors hover:text-[#4f7d0b]"
              >
                {SITE_INFO.phone}
              </a>
            </div>
            <div className="h-8 w-px bg-[#e2e8db]" aria-hidden="true" />
            <QuickActionButtons copied={copied} onShare={handleShare} />
          </div>
        )}

        {/* Tablet direct call pill */}
        <a
          href={SITE_INFO.phoneHref}
          className="hidden items-center gap-2 rounded-full bg-[#6ea815] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#4f7d0b] md:inline-flex lg:hidden"
        >
          <Phone className="h-3.5 w-3.5" aria-hidden="true" />
          <span className="tabular-nums">{SITE_INFO.phone}</span>
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#e2e8db] text-[#161d18] transition-colors hover:bg-[#f2f7ea] md:hidden"
          onClick={() => setOpen((prev) => !prev)}
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Bottom crisp green hairline (rendered inside hero on home so head overlaps cleanly) */}
      {!isHome && <div className="h-[3px] w-full bg-[#6ea815]" aria-hidden="true" />}

      {open && (
        <nav
          aria-label="Navegación móvil"
          className="border-b border-[#e2e8db] bg-white px-5 py-5 shadow-lg md:hidden"
        >
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "rounded-lg px-4 py-3 text-base font-semibold transition-colors",
                    active
                      ? "bg-[#f2f7ea] text-[#4f7d0b]"
                      : "text-[#161d18] hover:bg-[#f7f9f4]"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-[#e2e8db] pt-4">
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#6ea815] px-4 py-3 text-sm font-semibold text-white"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Llamar</span>
              </a>
              <Link
                href="/contacto"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center rounded-full border border-[#6ea815] px-4 py-3 text-sm font-semibold text-[#4f7d0b]"
              >
                Pedir cita
              </Link>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

function QuickActionButtons({
  copied,
  onShare,
}: {
  copied: boolean;
  onShare: () => void;
}) {
  return (
    <div className="flex items-center gap-1.5" aria-label="Acciones rápidas">
      <a
        href={SITE_INFO.phoneHref}
        title={`Llamar al ${SITE_INFO.phone}`}
        aria-label={`Llamar al ${SITE_INFO.phone}`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#6ea815] text-white transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#4f7d0b]"
      >
        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <a
        href={SITE_INFO.emailHref}
        title={`Enviar correo a ${SITE_INFO.email}`}
        aria-label="Enviar correo electrónico"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#23332c] text-white transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#161d18]"
      >
        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <a
        href={SITE_INFO.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        title="Ver ubicación en Google Maps"
        aria-label="Ver ubicación en Google Maps"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef4e5] text-[#4f7d0b] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#dfeacc]"
      >
        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
      </a>
      <button
        type="button"
        onClick={onShare}
        title={copied ? "Enlace copiado" : "Compartir página"}
        aria-label={copied ? "Enlace copiado" : "Compartir página"}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[#eef4e5] text-[#4f7d0b] transition-transform duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#dfeacc]"
      >
        {copied ? (
          <Check className="h-3.5 w-3.5" aria-hidden="true" />
        ) : (
          <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </button>
    </div>
  );
}

import Link from "next/link";
import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { INTEREST_LINKS, NAV_LINKS, SITE_INFO } from "@/data/site-content";
import { BrandLogo } from "./BrandLogo";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#141f1a] text-[#dce4d3]">
      {/* Subtle architectural wave accent */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute right-0 bottom-0 h-56 w-auto opacity-15"
        viewBox="0 0 420 220"
        fill="none"
      >
        <path
          d="M420 220V20C310 55 240 130 120 175C65 196 25 208 0 220H420Z"
          fill="#6EA815"
        />
      </svg>

      <div className="relative mx-auto max-w-[1320px] px-5 pt-16 pb-10 sm:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <Link href="/" className="inline-block">
              <BrandLogo variant="dark" />
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#b4c1aa]">
              Más de 18 años ayudando a pacientes de Etxebarri y Bizkaia a recuperar su
              movilidad, aliviar el dolor y mejorar su calidad de vida desde{" "}
              {SITE_INFO.foundedYear}.
            </p>
            <Link
              href="/contacto"
              className="inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-5 py-2.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:bg-[#5c8d11]"
            >
              <span>Pedir cita</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="lg:col-span-2">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#9be12c]">
              Navegación
            </h2>
            <ul className="space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#dce4d3] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              {INTEREST_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[#b4c1aa] transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/politica-de-privacidad"
                  className="text-[#b4c1aa] transition-colors hover:text-white"
                >
                  Política de privacidad
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#9be12c]">
              Contacto
            </h2>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2.5 text-white transition-colors hover:text-[#9be12c]"
                >
                  <Phone className="h-4 w-4 text-[#9be12c]" aria-hidden="true" />
                  <span className="font-semibold tabular-nums">{SITE_INFO.phone}</span>
                </a>
              </li>
              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-center gap-2.5 break-all text-[#dce4d3] transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#9be12c]" aria-hidden="true" />
                  <span>{SITE_INFO.email}</span>
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#9be12c]"
                  aria-hidden="true"
                />
                <a
                  href={SITE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#dce4d3] transition-colors hover:text-white"
                >
                  {SITE_INFO.address}
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#9be12c]">
              Horario de consulta
            </h2>
            <ul className="space-y-3 text-sm">
              {SITE_INFO.hours.map((item) => (
                <li
                  key={item.days}
                  className="flex items-start justify-between gap-3 border-b border-white/10 pb-2.5 last:border-b-0"
                >
                  <span className="inline-flex items-center gap-2 font-medium text-white">
                    <Clock className="h-3.5 w-3.5 text-[#9be12c]" aria-hidden="true" />
                    {item.days}
                  </span>
                  <div className="text-right tabular-nums text-[#b4c1aa]">
                    {item.slots.map((slot) => (
                      <p key={slot}>{slot}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#91a087] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {SITE_INFO.fullName} · {SITE_INFO.legalName} (
            {SITE_INFO.nif})
          </p>
          <p>Calle Antonio Epalza, 9 · 48450 Etxebarri, Bizkaia</p>
        </div>
      </div>
    </footer>
  );
}

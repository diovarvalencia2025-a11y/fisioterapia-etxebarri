import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import {
  ArrowRight,
  ChevronRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { ContactForm } from "@/components/sites/fisioterapia-etxebarri/ContactForm";
import { LiveStatusBadge } from "@/components/sites/fisioterapia-etxebarri/LiveStatusBadge";
import { Reveal } from "@/components/sites/fisioterapia-etxebarri/Reveal";
import { SITE_INFO } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Contacto y citas",
  description:
    "Pide cita en Fisioterapia y Rehabilitación Etxebarri. Calle Antonio Epalza, 9, 48450 Etxebarri. Teléfono 944 494 029.",
};

export default function ContactoPage() {
  return (
    <div className="bg-white">
      {/* Page Hero — Full-bleed therapeutic massage photo matching original + cohesive brand system */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#17231e] py-16 text-white sm:min-h-[420px] sm:py-20">
        <Image
          src={SITE_INFO.assets.masajeCervical}
          alt="Sesión de masaje terapéutico en Fisioterapia y Rehabilitación Etxebarri"
          fill
          priority
          className="object-cover object-[center_35%]"
          sizes="100vw"
        />

        {/* Airy translucent scrim so the massage photo shines warmly across the whole hero */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(94deg,rgba(20,30,25,0.78)_0%,rgba(22,33,28,0.62)_30%,rgba(24,36,30,0.32)_56%,rgba(24,36,30,0.08)_78%,rgba(24,36,30,0)_100%)]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121c18]/65 via-transparent to-[#121c18]/18 md:hidden"
        />

        {/* Restored signature green curved triangle at bottom-left */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-[140px] w-[210px] sm:h-[175px] sm:w-[260px]"
          viewBox="0 0 340 240"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M0 40C72 115 145 182 285 240H0V40Z"
            fill="#6EA815"
            fillOpacity="0.85"
          />
          <path
            d="M0 105C58 158 128 205 220 240H0V105Z"
            fill="#4F7D0B"
            fillOpacity="0.70"
          />
        </svg>

        <div className="relative z-20 mx-auto flex w-full max-w-[1320px] flex-col gap-6 px-5 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Ruta de navegación" className="text-xs font-medium text-[#d2deca]">
              <ol className="flex items-center gap-2">
                <li>
                  <Link href="/" className="hover:text-white">
                    Inicio
                  </Link>
                </li>
                <li aria-hidden="true">
                  <ChevronRight className="h-3.5 w-3.5" />
                </li>
                <li className="text-[#a3e635]">Contacto</li>
              </ol>
            </nav>

            <h1 className="hero-enter mt-5 font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
              Queremos <span className="text-[#82cc1a]">ayudarte</span>
            </h1>
            <p className="hero-enter-delay-1 mt-4 max-w-xl text-base leading-relaxed text-[#e6ede0] sm:text-lg">
              Reserva tu cita por teléfono, correo electrónico o con el
              formulario. Estamos en el centro de Etxebarri.
            </p>
          </div>

          <a
            href={SITE_INFO.phoneHref}
            className="hero-enter-delay-2 inline-flex w-fit items-center gap-3 rounded-full bg-[linear-gradient(135deg,#7ac217_0%,#5c930f_100%)] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(110,168,21,0.7)] transition-all hover:-translate-y-0.5 hover:brightness-105"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span className="tabular-nums">Llamar ahora: {SITE_INFO.phone}</span>
          </a>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 lg:grid-cols-12 lg:py-20">
        {/* Left info column */}
        <div className="space-y-6 lg:col-span-5">
          <Reveal className="rounded-3xl border border-[#e2e8db] bg-[#f7f9f4] p-7">
            <h2 className="font-display text-xl font-bold text-[#161d18]">
              Información de contacto
            </h2>
            <ul className="mt-5 space-y-5 text-sm">
              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6ea815] shadow-sm">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#667168]">
                    Teléfono
                  </p>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="mt-0.5 block font-display text-lg font-bold tabular-nums text-[#161d18] transition-colors hover:text-[#4f7d0b]"
                  >
                    {SITE_INFO.phone}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6ea815] shadow-sm">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#667168]">
                    Correo electrónico
                  </p>
                  <a
                    href={SITE_INFO.emailHref}
                    className="mt-0.5 block break-all font-medium text-[#161d18] transition-colors hover:text-[#4f7d0b]"
                  >
                    {SITE_INFO.email}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-3.5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#6ea815] shadow-sm">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#667168]">
                    Dirección
                  </p>
                  <p className="mt-0.5 font-medium text-[#161d18]">
                    {SITE_INFO.address}
                  </p>
                  <a
                    href={SITE_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1.5 inline-flex items-center gap-1 text-xs font-bold text-[#4f7d0b] hover:underline"
                  >
                    <span>Cómo llegar en Google Maps</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </div>
              </li>
            </ul>
          </Reveal>

          <Reveal delayMs={80} className="rounded-3xl border border-[#e2e8db] bg-white p-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <Clock className="h-5 w-5 text-[#6ea815]" aria-hidden="true" />
                <h2 className="font-display text-xl font-bold text-[#161d18]">
                  Horario de consulta
                </h2>
              </div>
              <LiveStatusBadge />
            </div>

            <ul className="mt-5 space-y-3 text-sm">
              {SITE_INFO.hours.map((item) => (
                <li
                  key={item.days}
                  className="flex items-start justify-between gap-4 border-b border-[#edf1e7] pb-3 last:border-b-0 last:pb-0"
                >
                  <span className="font-semibold text-[#161d18]">{item.days}</span>
                  <div className="text-right tabular-nums text-[#505b53]">
                    {item.slots.map((slot) => (
                      <p key={slot}>{slot}</p>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delayMs={140} className="rounded-3xl border border-[#e2e8db] bg-[#f7f9f4] p-7">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
              Aseguradoras aceptadas
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {SITE_INFO.insurers.map((name) => (
                <span
                  key={name}
                  className="rounded-full border border-[#d9e2ce] bg-white px-3 py-1 text-xs font-semibold text-[#28332b]"
                >
                  {name}
                </span>
              ))}
              <span className="rounded-full bg-[#e9f2dc] px-3 py-1 text-xs font-semibold text-[#4f7d0b]">
                y muchos más
              </span>
            </div>
          </Reveal>
        </div>

        {/* Right smart appointment form */}
        <Reveal delayMs={100} className="lg:col-span-7">
          <Suspense
            fallback={
              <div className="h-[540px] animate-pulse rounded-3xl border border-[#e2e8db] bg-[#f7f9f4]" />
            }
          >
            <ContactForm heading="Solicita tu cita" />
          </Suspense>
        </Reveal>
      </section>

      {/* Map + Clinic Preview */}
      <section className="border-t border-[#e2e8db] bg-[#f7f9f4] py-16">
        <div className="mx-auto grid max-w-[1320px] gap-8 px-5 sm:px-8 lg:grid-cols-12">
          <Reveal className="overflow-hidden rounded-3xl border border-[#e2e8db] bg-white shadow-sm lg:col-span-8">
            <iframe
              title="Ubicación de Fisioterapia y Rehabilitación Etxebarri"
              src={SITE_INFO.mapsEmbedUrl}
              className="h-[340px] w-full border-0"
              loading="lazy"
            />
          </Reveal>

          <Reveal
            delayMs={80}
            className="flex flex-col overflow-hidden rounded-3xl border border-[#e2e8db] bg-white lg:col-span-4"
          >
            <div className="relative h-48 w-full">
              <Image
                src={SITE_INFO.assets.salaClinica}
                alt="Interior de Fisioterapia y Rehabilitación Etxebarri"
                fill
                className="object-cover"
              />
            </div>
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <h3 className="font-display text-lg font-bold text-[#161d18]">
                  ¿Aún no conoces nuestros tratamientos?
                </h3>
                <p className="mt-1.5 text-sm text-[#505b53]">
                  Revisa nuestras terapias de rehabilitación, masaje, ondas de
                  choque y magnetoterapia.
                </p>
              </div>
              <Link
                href="/servicios"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-[#4f7d0b] hover:underline"
              >
                <span>Ver tratamientos</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

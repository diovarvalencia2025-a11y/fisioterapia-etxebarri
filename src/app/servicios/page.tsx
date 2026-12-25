import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronRight,
  Phone,
} from "lucide-react";
import { AtroposShowcaseCard } from "@/components/sites/fisioterapia-etxebarri/AtroposShowcaseCard";
import { Reveal } from "@/components/sites/fisioterapia-etxebarri/Reveal";
import {
  CARE_PROCESS,
  INTEREST_LINKS,
  SITE_INFO,
  TREATMENTS,
} from "@/data/site-content";

export const metadata: Metadata = {
  title: "Tratamientos",
  description:
    "Fisioterapia y rehabilitación traumatológica y deportiva, masaje terapéutico, ondas de choque y magnetoterapia en Etxebarri.",
};

export default function ServiciosPage() {
  return (
    <div className="bg-white">
      {/* Page Hero — Full-bleed clinic room photo matching original + cohesive brand system */}
      <section className="relative flex min-h-[380px] items-center overflow-hidden bg-[#17231e] py-16 text-white sm:min-h-[420px] sm:py-20">
        <Image
          src={SITE_INFO.assets.salaClinica}
          alt="Sala de tratamiento de Fisioterapia y Rehabilitación Etxebarri"
          fill
          priority
          className="object-cover object-[center_55%]"
          sizes="100vw"
        />

        {/* Airy translucent scrim so the clinic room shines clearly across the whole hero */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[linear-gradient(94deg,rgba(20,30,25,0.78)_0%,rgba(22,33,28,0.62)_30%,rgba(24,36,30,0.34)_56%,rgba(24,36,30,0.10)_78%,rgba(24,36,30,0)_100%)]"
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

        <div className="relative z-20 mx-auto w-full max-w-[1320px] px-5 sm:px-8">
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
              <li className="text-[#a3e635]">Tratamientos</li>
            </ol>
          </nav>

          <h1 className="hero-enter mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.06] tracking-[-0.03em] sm:text-5xl">
            Tratamientos especializados para{" "}
            <span className="text-[#82cc1a]">tu recuperación</span>
          </h1>
          <p className="hero-enter-delay-1 mt-4 max-w-2xl text-base leading-relaxed text-[#e6ede0] sm:text-lg">
            Expertos en traumatología y rehabilitación. Soluciones curativas para
            todo tipo de lesiones y edades desde {SITE_INFO.foundedYear}.
          </p>

          {/* Connected anchor pills */}
          <div className="hero-enter-delay-2 mt-8 flex flex-wrap gap-2.5">
            {TREATMENTS.map((item) => (
              <a
                key={item.slug}
                href={`#${item.slug}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#16221d]/55 px-4 py-2 text-xs font-semibold text-white backdrop-blur-sm transition-all hover:-translate-y-0.5 hover:border-[#82cc1a] hover:bg-[#6ea815]/35"
              >
                <span className="text-[#a3e635]">{item.number}</span>
                <span>{item.shortTitle}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Alternating editorial treatment chapters */}
      <section className="mx-auto max-w-[1320px] space-y-20 px-5 py-20 sm:px-8 lg:space-y-28 lg:py-24">
        {TREATMENTS.map((item, idx) => {
          const reversed = idx % 2 === 1;
          return (
            <article
              key={item.slug}
              id={item.slug}
              className="scroll-mt-28 grid items-center gap-10 lg:grid-cols-12 lg:gap-16"
            >
              <Reveal
                className={
                  reversed
                    ? "lg:order-2 lg:col-span-6"
                    : "lg:col-span-6"
                }
              >
                <AtroposShowcaseCard activeOffset={18}>
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#e2e8db] bg-[#f7f9f4]">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      data-atropos-offset="-3"
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                    <span
                      data-atropos-offset="5"
                      className="absolute top-4 left-4 rounded-full bg-white/92 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#161d18] shadow-sm backdrop-blur-sm"
                    >
                      <span className="text-[#6ea815]">{item.number}</span> ·{" "}
                      {item.eyebrow}
                    </span>
                  </div>
                </AtroposShowcaseCard>
              </Reveal>

              <Reveal
                delayMs={90}
                className={
                  reversed
                    ? "space-y-5 lg:order-1 lg:col-span-6"
                    : "space-y-5 lg:col-span-6"
                }
              >
                <span className="font-display text-sm font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
                  Tratamiento {item.number}
                </span>
                <h2 className="font-display text-3xl font-bold leading-tight tracking-[-0.025em] text-[#161d18] sm:text-4xl">
                  {item.title}
                </h2>
                <div className="space-y-3.5 text-[15px] leading-relaxed text-[#4d5850] sm:text-base">
                  {item.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <ul className="space-y-2.5 pt-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-center gap-3 text-sm font-semibold text-[#161d18]"
                    >
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#edf5df] text-[#4f7d0b]">
                        <Check className="h-3.5 w-3.5" strokeWidth={2.5} aria-hidden="true" />
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap items-center gap-3 pt-4">
                  <Link
                    href={`/contacto?tratamiento=${item.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(110,168,21,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#5c8d11]"
                  >
                    <Calendar className="h-4 w-4" aria-hidden="true" />
                    <span>Pedir cita para este tratamiento</span>
                    <ChevronRight
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                  <a
                    href={SITE_INFO.phoneHref}
                    className="inline-flex items-center gap-2 rounded-full border border-[#d5dec9] px-5 py-3 text-sm font-semibold text-[#161d18] transition-colors hover:bg-[#f2f7ea]"
                  >
                    <Phone className="h-4 w-4 text-[#4f7d0b]" aria-hidden="true" />
                    <span className="tabular-nums">{SITE_INFO.phone}</span>
                  </a>
                </div>
              </Reveal>
            </article>
          );
        })}
      </section>

      {/* Care Process */}
      <section className="border-y border-[#e2e8db] bg-[#f7f9f4] py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
              Nuestro método
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#161d18] sm:text-4xl">
              Cómo te acompañamos desde la primera visita
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {CARE_PROCESS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 80}>
                <div className="h-full rounded-2xl border border-[#e2e8db] bg-white p-8">
                  <span className="font-display text-3xl font-extrabold text-[#6ea815] tabular-nums">
                    {item.step}
                  </span>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#161d18]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#505b53]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Insurers + SEO Guides + Final CTA */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#161d18] sm:text-4xl">
              ¿Quieres pedir una cita o consultar tu seguro?
            </h2>
            <p className="mt-3 max-w-xl text-base text-[#505b53]">
              Atendemos pacientes particulares y seguros médicos privados ({SITE_INFO.insurers.join(", ")} y muchos más).
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/contacto"
                className="inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-7 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#5c8d11]"
              >
                <span>Ir a contacto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="inline-flex items-center rounded-full border border-[#d5dec9] px-6 py-3.5 text-sm font-semibold text-[#161d18] hover:bg-[#f2f7ea]"
              >
                Volver a Inicio
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="rounded-2xl border border-[#e2e8db] bg-[#f7f9f4] p-7 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
              Información relacionada
            </p>
            <ul className="mt-4 space-y-3">
              {INTEREST_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between gap-3 rounded-xl border border-[#e2e8db] bg-white px-4 py-3.5 text-sm font-semibold text-[#161d18] transition-colors hover:border-[#6ea815]"
                  >
                    <span>{link.label}</span>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#6ea815] transition-transform group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>
    </div>
  );
}

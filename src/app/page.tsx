import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronRight,
  Clock,
  HeartPulse,
  Leaf,
  MapPin,
  PersonStanding,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AtroposShowcaseCard } from "@/components/sites/fisioterapia-etxebarri/AtroposShowcaseCard";
import { Reveal } from "@/components/sites/fisioterapia-etxebarri/Reveal";
import {
  CLINIC_STATS,
  HERO_BENEFITS,
  HOME_CONTENT,
  SITE_INFO,
  TREATMENTS,
} from "@/data/site-content";

const BENEFIT_ICONS = {
  dolor: PersonStanding,
  recuperacion: Sparkles,
  salud: HeartPulse,
  atencion: ShieldCheck,
  bienestar: Leaf,
} as const;

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* ================================================================= */}
      {/* HERO — Pop-out head + luminous airy clinic backdrop + green wave  */}
      {/* ================================================================= */}
      <section className="relative flex min-h-[430px] items-center bg-[#32403a] lg:h-[430px]">
        {/* Crisp 3px green accent bar sitting directly behind her head with zero gap above photo */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-[3px] z-20 h-[3px] bg-[#6ea815]"
        />

        {/* Clipped background layer — real clinic light continues seamlessly edge-to-edge behind text */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {/* Luminous softly blurred clinic backdrop across the whole hero (prevents flat dark patch on left) */}
          <Image
            src={SITE_INFO.assets.salaClinica}
            alt=""
            fill
            priority
            unoptimized
            className="scale-105 object-cover object-left opacity-70 blur-[3px]"
            sizes="100vw"
            aria-hidden="true"
          />

          {/* Mobile/tablet full-bleed hero image (no header overlap below lg) */}
          <Image
            src={SITE_INFO.assets.heroBg}
            alt="Fisioterapeuta atendiendo a un paciente en Fisioterapia y Rehabilitación Etxebarri"
            fill
            priority
            unoptimized
            className="object-cover object-right-top lg:hidden"
            sizes="100vw"
          />

          {/* Single continuous translucent veil across full width (zero fighting layers, zero vertical step) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-[linear-gradient(90deg,rgba(20,30,25,0.82)_0%,rgba(22,33,28,0.68)_26%,rgba(24,36,30,0.46)_48%,rgba(24,36,30,0.18)_68%,rgba(24,36,30,0.00)_84%)]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-10 bg-gradient-to-t from-[#121c18]/78 via-[#121c18]/22 to-[#121c18]/12 md:hidden"
          />

          {/* Restored signature sweeping green curved triangle at bottom-left */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-1 -left-1 z-20 h-[165px] w-[235px] sm:h-[205px] sm:w-[295px]"
            viewBox="0 0 340 240"
            fill="none"
            preserveAspectRatio="none"
          >
            <path
              d="M0 40C72 115 145 182 285 240H0V40Z"
              fill="#6EA815"
              fillOpacity="0.88"
            />
            <path
              d="M0 105C58 158 128 205 220 240H0V105Z"
              fill="#4F7D0B"
              fillOpacity="0.72"
            />
          </svg>
        </div>

        {/* Desktop pop-out physiotherapist photo pinned flush right, masked softly into transparent left */}
        <div className="pointer-events-none absolute right-0 bottom-0 -top-[88.5px] z-30 hidden lg:block">
          <Image
            src={SITE_INFO.assets.heroPopout}
            alt="Fisioterapeuta atendiendo a un paciente en Fisioterapia y Rehabilitación Etxebarri"
            width={1232}
            height={738}
            priority
            unoptimized
            style={{
              WebkitMaskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.18) 8%, rgba(0,0,0,0.65) 18%, black 30%, black 100%)",
              maskImage:
                "linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.18) 8%, rgba(0,0,0,0.65) 18%, black 30%, black 100%)",
            }}
            className="block h-full w-auto max-w-none select-none"
          />
        </div>

        <div className="relative z-40 mx-auto w-full max-w-[1320px] px-5 py-10 sm:px-8 lg:py-6">
          <div className="max-w-[500px]">
            <h1 className="hero-enter font-display text-[2.4rem] font-extrabold leading-[1.03] tracking-[-0.03em] text-white sm:text-[3rem] lg:text-[3.2rem]">
              Fisioterapia y
              <br />
              Rehabilitación
              <br />
              <span className="text-[#82cc1a]">Etxebarri</span>
            </h1>

            <div className="hero-enter-delay-1 mt-4 flex items-start gap-4">
              <span
                aria-hidden="true"
                className="mt-3 hidden h-[2px] w-14 shrink-0 rounded-full bg-[#82cc1a] sm:block"
              />
              <p className="font-display text-lg font-bold leading-snug text-white sm:text-[1.35rem]">
                Recupera tu bienestar.
                <br />
                Vuelve a moverte{" "}
                <em className="italic text-[#a3e635]">sin límites.</em>
              </p>
            </div>

            <p className="hero-enter-delay-2 mt-3 max-w-[450px] text-[14.5px] leading-relaxed text-[#e3e9e0] sm:pl-[72px] sm:text-[15px]">
              Tratamientos personalizados de fisioterapia y rehabilitación para
              ayudarte a recuperar tu movilidad y mejorar tu calidad de vida.
            </p>

            <div className="hero-enter-delay-3 mt-5 flex flex-wrap items-center gap-3 sm:pl-[72px]">
              <Link
                href="/contacto"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[linear-gradient(135deg,#7ac217_0%,#5c930f_100%)] px-7 py-3.5 text-[15px] font-bold text-white shadow-[0_14px_30px_-10px_rgba(110,168,21,0.68)] transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 active:translate-y-0"
              >
                <Calendar className="h-[18px] w-[18px]" aria-hidden="true" />
                <span>Pedir cita</span>
                <ChevronRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
              <a
                href={SITE_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-5 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Phone className="h-4 w-4 text-[#a3e635]" aria-hidden="true" />
                <span className="tabular-nums">{SITE_INFO.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 5-COLUMN ICON BENEFIT STRIP — Faithful to approved mockup         */}
      {/* ================================================================= */}
      <section className="border-b border-[#e2e8db] bg-white">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid grid-cols-2 gap-y-4 py-6 sm:grid-cols-3 md:grid-cols-5 md:divide-x md:divide-[#e2e8db] md:py-5">
            {HERO_BENEFITS.map((benefit) => {
              const Icon = BENEFIT_ICONS[benefit.id];
              return (
                <div
                  key={benefit.id}
                  className="flex items-center justify-center gap-3 px-4 py-1 text-left"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f3f8ea] text-[#6ea815]">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <span className="text-[13px] font-semibold leading-tight text-[#253028] sm:text-sm">
                    {benefit.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* EDITORIAL INTRO SPLIT — Faithful to approved mockup               */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-[#e2e8db] bg-[#f7f9f4]">
        <div className="mx-auto grid max-w-[1320px] items-stretch md:grid-cols-12">
          <div className="relative min-h-[290px] overflow-hidden md:col-span-5 md:min-h-[360px]">
            <Image
              src={SITE_INFO.assets.salaClinica}
              alt="Sala de tratamiento luminosa de la clínica en Etxebarri"
              fill
              className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              sizes="(max-width: 768px) 100vw, 42vw"
            />
          </div>

          <div className="relative flex flex-col justify-center overflow-hidden px-6 py-12 sm:px-10 md:col-span-7 md:py-16 lg:px-14">
            {/* Soft layered green wave accent bottom-right */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -bottom-4 h-52 w-72 opacity-45"
              viewBox="0 0 320 220"
              fill="none"
            >
              <path
                d="M320 220V20C220 75 150 155 10 220H320Z"
                fill="#D6ECAE"
              />
              <path
                d="M320 220V95C255 135 200 185 110 220H320Z"
                fill="#B1DA6E"
                fillOpacity="0.65"
              />
            </svg>

            <Reveal className="relative z-10 max-w-xl space-y-5">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
                <span className="h-[2px] w-7 rounded-full bg-[#6ea815]" aria-hidden="true" />
                <span>Desde {SITE_INFO.foundedYear} en Etxebarri</span>
              </div>

              <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#161d18] sm:text-[2.15rem] sm:leading-[1.15]">
                {HOME_CONTENT.introTitle}
              </h2>

              <p className="text-[15px] leading-relaxed text-[#465149] sm:text-base">
                {HOME_CONTENT.introLeadBefore}
                <strong className="font-semibold text-[#161d18]">
                  {HOME_CONTENT.introLeadStrong}
                </strong>
                {HOME_CONTENT.introLeadAfter}
              </p>

              <div className="pt-1">
                <Link
                  href="/servicios"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-6 py-3 text-sm font-bold text-white shadow-[0_10px_22px_-10px_rgba(110,168,21,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#5b8c10]"
                >
                  <span>{HOME_CONTENT.introCta}</span>
                  <ChevronRight
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* SIGNATURE TREATMENTS — Atropos 3D Parallax Cards                  */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 lg:py-24">
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#4f7d0b]">
              Áreas de especialidad
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.025em] text-[#161d18] sm:text-4xl">
              {HOME_CONTENT.treatmentsHeading}
            </h2>
            <p className="mt-3 text-base text-[#505b53]">
              {HOME_CONTENT.treatmentsSubheading}
            </p>
          </div>
          <Link
            href="/servicios"
            className="group inline-flex shrink-0 items-center gap-2 text-sm font-bold text-[#4f7d0b] transition-colors hover:text-[#161d18]"
          >
            <span>Ver todos los tratamientos</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {TREATMENTS.map((item, idx) => (
            <Reveal key={item.slug} delayMs={idx * 90} className="flex flex-col">
              <AtroposShowcaseCard activeOffset={20}>
                <Link
                  href={`/servicios#${item.slug}`}
                  className="group relative flex min-h-[420px] w-full flex-col justify-between overflow-hidden rounded-2xl bg-[#17231e] p-6 sm:aspect-[4/5]"
                >
                  <Image
                    src={item.homeImage}
                    alt={item.alt}
                    fill
                    data-atropos-offset="-4"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[linear-gradient(180deg,rgba(20,31,26,0.16)_0%,rgba(20,31,26,0.32)_45%,rgba(20,31,26,0.94)_100%)]"
                  />

                  <span
                    data-atropos-offset="5"
                    className="relative z-10 inline-flex w-fit items-center gap-2 rounded-full bg-white/92 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#26342c] backdrop-blur-sm"
                  >
                    <span className="text-[#6ea815]">{item.number}</span>
                    <span>{item.eyebrow}</span>
                  </span>

                  <div
                    data-atropos-offset="6"
                    className="relative z-10 mt-16 text-white"
                  >
                    <h3 className="font-display text-2xl font-bold leading-tight tracking-[-0.02em]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#dce5d4]">
                      {item.summary}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#a3e635]">
                      <span>Explorar tratamiento</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </Link>
              </AtroposShowcaseCard>

              <div className="mt-4 flex items-center justify-between px-1">
                <Link
                  href={`/servicios#${item.slug}`}
                  className="text-sm font-semibold text-[#161d18] transition-colors hover:text-[#4f7d0b]"
                >
                  Ver detalles
                </Link>
                <Link
                  href={`/contacto?tratamiento=${item.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-[#f2f7ea] px-3.5 py-1.5 text-xs font-bold text-[#4f7d0b] transition-colors hover:bg-[#6ea815] hover:text-white"
                >
                  <span>Pedir cita</span>
                  <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ================================================================= */}
      {/* TRUST METRICS & PRIVATE INSURERS                                  */}
      {/* ================================================================= */}
      <section className="border-y border-[#e2e8db] bg-[#f7f9f4]">
        <div className="mx-auto max-w-[1320px] px-5 py-16 sm:px-8">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {CLINIC_STATS.map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 60}>
                <p className="font-display text-4xl font-extrabold tracking-tight text-[#4f7d0b] tabular-nums sm:text-5xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-sm font-medium text-[#505b53]">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>

          <div className="mt-14 border-t border-[#dde4d4] pt-10">
            <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-[#505b53]">
              Trabajamos con particulares y seguros médicos privados
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 sm:gap-x-12">
              {SITE_INFO.insurers.map((insurer) => (
                <span
                  key={insurer}
                  className="font-display text-lg font-bold tracking-tight text-[#334037] transition-colors hover:text-[#4f7d0b] sm:text-xl"
                >
                  {insurer}
                </span>
              ))}
              <span className="text-sm font-medium text-[#667168]">
                y muchos más
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* FINAL APPOINTMENT BAND                                            */}
      {/* ================================================================= */}
      <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] bg-[#17231e] px-7 py-12 text-white sm:px-12 sm:py-16 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10">
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-full w-auto opacity-25"
              viewBox="0 0 420 300"
              fill="none"
            >
              <path
                d="M420 300V0C310 85 215 190 0 300H420Z"
                fill="#6EA815"
              />
            </svg>

            <div className="relative z-10 lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#a3e635]">
                Cita previa · Etxebarri
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-4xl">
                {HOME_CONTENT.ctaTitle}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#cfd9c7]">
                {HOME_CONTENT.ctaSubtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contacto"
                  className="inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_26px_-10px_rgba(110,168,21,0.7)] transition-all hover:-translate-y-0.5 hover:bg-[#5c900f]"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Ir a contacto y cita</span>
                </Link>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  <Phone className="h-4 w-4 text-[#a3e635]" aria-hidden="true" />
                  <span className="tabular-nums">{SITE_INFO.phone}</span>
                </a>
              </div>
            </div>

            <div className="relative z-10 mt-10 space-y-4 rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm lg:col-span-5 lg:mt-0">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#a3e635]" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#a3e635]">
                    Dónde estamos
                  </p>
                  <p className="mt-1 text-sm font-medium text-white">
                    {SITE_INFO.address}
                  </p>
                </div>
              </div>
              <div className="border-t border-white/10 pt-4 flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#a3e635]" aria-hidden="true" />
                <div className="text-sm text-[#dce5d4]">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#a3e635]">
                    Horario
                  </p>
                  <p className="mt-1 tabular-nums">Lun – Jue: 8:30–13:30 y 16:00–20:00</p>
                  <p className="tabular-nums">Viernes: 8:30–13:30 · Sáb–Dom: Cerrado</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

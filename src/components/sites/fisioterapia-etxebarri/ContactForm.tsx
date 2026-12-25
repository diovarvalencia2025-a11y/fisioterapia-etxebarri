"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CalendarCheck, CheckCircle2, Phone } from "lucide-react";
import { SITE_INFO, TREATMENTS } from "@/data/site-content";

export function ContactForm({ heading = "Solicita tu cita" }: { heading?: string }) {
  const searchParams = useSearchParams();
  const initialParam = searchParams.get("tratamiento") ?? "";
  const urlTreatment = TREATMENTS.some((t) => t.slug === initialParam)
    ? initialParam
    : "general";

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [treatmentOverride, setTreatmentOverride] = useState<string | null>(null);
  const treatment = treatmentOverride ?? urlTreatment;
  const setTreatment = (val: string) => setTreatmentOverride(val);
  const [insurer, setInsurer] = useState("Particular");
  const [slot, setSlot] = useState("Mañana (8:30 – 13:30)");
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "error" | "submitted">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim() || !accepted) {
      setStatus("error");
      return;
    }
    setStatus("submitted");
  }

  const selectedTreatmentLabel =
    TREATMENTS.find((t) => t.slug === treatment)?.title ?? "Valoración general";

  if (status === "submitted") {
    return (
      <div className="rounded-3xl border border-[#d6e4c1] bg-[#f4f9ec] p-8 sm:p-10">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6ea815] text-white">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-display text-2xl font-bold text-[#161d18]">
          Solicitud recibida, {name}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#505b53]">
          Hemos registrado tu consulta sobre{" "}
          <strong className="text-[#161d18]">{selectedTreatmentLabel}</strong> ({insurer} ·{" "}
          {slot}). En la web definitiva esta solicitud llegará directamente al correo de la
          clínica.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-full bg-[#6ea815] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4f7d0b]"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            <span>Confirmar al {SITE_INFO.phone}</span>
          </a>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setMessage("");
            }}
            className="rounded-full border border-[#cdd8be] bg-white px-5 py-2.5 text-sm font-semibold text-[#161d18] hover:bg-[#eef3e6]"
          >
            Enviar otra consulta
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-[#e2e8db] bg-white p-7 shadow-[0_18px_50px_-24px_rgba(23,35,30,0.16)] sm:p-10"
      noValidate
    >
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f2f7ea] text-[#4f7d0b]">
          <CalendarCheck className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-[#161d18]">
            {heading}
          </h2>
          <p className="text-xs text-[#505b53]">
            Te respondemos lo antes posible en horario de consulta.
          </p>
        </div>
      </div>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="cf-treatment" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Tratamiento
          </label>
          <select
            id="cf-treatment"
            value={treatment}
            onChange={(e) => setTreatment(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm font-medium text-[#161d18] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
          >
            <option value="general">Valoración general</option>
            {TREATMENTS.map((item) => (
              <option key={item.slug} value={item.slug}>
                {item.title}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="cf-insurer" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Seguro médico
          </label>
          <select
            id="cf-insurer"
            value={insurer}
            onChange={(e) => setInsurer(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm font-medium text-[#161d18] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
          >
            <option value="Particular">Particular (sin seguro)</option>
            {SITE_INFO.insurers.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
            <option value="Otro seguro">Otro seguro médico</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="cf-name" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Nombre completo *
          </label>
          <input
            id="cf-name"
            type="text"
            placeholder="Ej. Ander Etxebarria"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm text-[#161d18] placeholder:text-[#8c968b] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
            required
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="cf-phone" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Teléfono
          </label>
          <input
            id="cf-phone"
            type="tel"
            placeholder="Ej. 600 123 456"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm text-[#161d18] placeholder:text-[#8c968b] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
          />
        </div>
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <div className="grid gap-1.5">
          <label htmlFor="cf-email" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Correo electrónico *
          </label>
          <input
            id="cf-email"
            type="email"
            placeholder="nombre@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm text-[#161d18] placeholder:text-[#8c968b] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
            required
          />
        </div>

        <div className="grid gap-1.5">
          <label htmlFor="cf-slot" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
            Preferencia horaria
          </label>
          <select
            id="cf-slot"
            value={slot}
            onChange={(e) => setSlot(e.target.value)}
            className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm font-medium text-[#161d18] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
          >
            <option value="Mañana (8:30 – 13:30)">Mañana (8:30 – 13:30)</option>
            <option value="Tarde (16:00 – 20:00)">Tarde (16:00 – 20:00, Lun–Jue)</option>
            <option value="Indiferente">Indiferente</option>
          </select>
        </div>
      </div>

      <div className="mt-5 grid gap-1.5">
        <label htmlFor="cf-message" className="text-xs font-semibold uppercase tracking-wide text-[#505b53]">
          ¿En qué podemos ayudarte? *
        </label>
        <textarea
          id="cf-message"
          rows={4}
          placeholder="Cuéntanos brevemente tu molestia, lesión o consulta..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="rounded-xl border border-[#d6decb] bg-[#fbfcf9] px-3.5 py-2.5 text-sm text-[#161d18] placeholder:text-[#8c968b] transition-colors focus:border-[#6ea815] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#6ea815]/12"
          required
        />
      </div>

      <label className="mt-5 flex items-start gap-2.5 text-xs leading-relaxed text-[#505b53]">
        <input
          type="checkbox"
          checked={accepted}
          onChange={(e) => setAccepted(e.target.checked)}
          className="mt-0.5 h-4 w-4 rounded border-[#cfd7c5] accent-[#6ea815]"
          required
        />
        <span>
          He leído y acepto la{" "}
          <Link
            href="/politica-de-privacidad"
            className="font-semibold text-[#4f7d0b] underline underline-offset-2"
          >
            Política de Privacidad de datos
          </Link>
          .
        </span>
      </label>

      {status === "error" && (
        <p
          role="alert"
          className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-sm font-medium text-red-700"
        >
          Revisa los campos obligatorios (*) y acepta la política de privacidad para continuar.
        </p>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#6ea815] px-7 py-3.5 text-sm font-bold text-white shadow-[0_12px_24px_-10px_rgba(110,168,21,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#5b8c10] active:translate-y-0 sm:w-auto"
        >
          <span>Enviar solicitud de cita</span>
        </button>
        <span className="text-xs text-[#667168]">
          O llama directamente al{" "}
          <a href={SITE_INFO.phoneHref} className="font-semibold text-[#161d18] underline">
            {SITE_INFO.phone}
          </a>
        </span>
      </div>
    </form>
  );
}

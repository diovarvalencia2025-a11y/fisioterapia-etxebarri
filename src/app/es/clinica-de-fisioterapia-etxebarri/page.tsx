import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/sites/fisioterapia-etxebarri/ContactForm";

export const metadata: Metadata = {
  title: "Clínica de fisioterapia en Etxebarri: masajes para alivio y recuperación",
  description:
    "Clínica de fisioterapia en Etxebarri con resultados reales y atención personalizada: masajes, ondas de choque y magnetoterapia.",
};

const HIGHLIGHTS = [
  "Clínica de fisioterapia en Etxebarri con resultados excelentes",
  "Clínica de fisioterapia en Etxebarri con servicios profesionales",
  "Clínica de fisioterapia en Etxebarri para tu bienestar",
  "Clínica de fisioterapia en Etxebarri para tus necesidades",
];

export default function ClinicaFisioterapiaPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1e241b] sm:text-4xl">
          Clínica de fisioterapia en Etxebarri: masajes para alivio y recuperación
        </h1>
        <p className="text-base leading-relaxed text-[#52594e]">
          ¿En busca de una <strong>clínica de fisioterapia en Etxebarri</strong> que te ofrezca
          resultados reales y atención personalizada? ¡Bienvenido a{" "}
          <Link href="/" className="font-medium text-[#54820f] underline">
            Fisioterapia y Rehabilitación Etxebarri
          </Link>
          ! Nuestro compromiso es tu bienestar, brindándote soluciones efectivas para recuperar tu
          vitalidad y calidad de vida con ayuda de nuestros masajes, ondas de choque o
          magnetoterapia.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-[#1e241b]">
          Clínica de fisioterapia en Etxebarri en Fisioterapia y Rehabilitación Etxebarri
        </h2>
        <p className="text-base leading-relaxed text-[#52594e]">
          En Fisioterapia y Rehabilitación Etxebarri entendemos que cada paciente es único, y por
          eso nuestro equipo de expertos en fisioterapia se dedica a diseñar planes personalizados
          para atender tus necesidades específicas. Desde lesiones deportivas hasta rehabilitación
          postoperatoria, estamos aquí para ofrecerte la atención experta que mereces.
        </p>
        <p className="text-base leading-relaxed text-[#52594e]">
          Nuestros masajes tienen resultados excelentes como alivio y recuperación para liberar
          tensiones y mejorar la circulación.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-[#1e241b]">
          Atención Especializada en Fisioterapia en Etxebarri
        </h2>
        <p className="text-base leading-relaxed text-[#52594e]">
          Con tecnología de vanguardia y técnicas avanzadas, nuestra clínica de fisioterapia en
          Etxebarri se destaca por proporcionar tratamientos efectivos que aceleran tu recuperación
          y fortalecen tu cuerpo de manera integral.
        </p>
        <p className="text-base leading-relaxed text-[#52594e]">
          Descubre una experiencia de rehabilitación cálida y enfocada en tus objetivos de salud
          en Fisioterapia y Rehabilitación Etxebarri. Nuestro compromiso es devolverte la libertad
          de movimiento y ayudarte a recuperar tu máximo potencial.
        </p>
        <p className="text-base leading-relaxed text-[#52594e]">
          ¡Confía en nosotros para tu bienestar!{" "}
          <Link href="/contacto" className="font-medium text-[#54820f] underline">
            Contáctanos
          </Link>{" "}
          hoy mismo y da el primer paso hacia una vida sin limitaciones.
        </p>
      </section>

      <div className="grid gap-4 sm:grid-cols-2">
        {HIGHLIGHTS.map((item) => (
          <div
            key={item}
            className="rounded-lg border border-[#dfe5d7] bg-[#f5f7f2] p-4 text-sm font-semibold text-[#1e241b]"
          >
            {item}
          </div>
        ))}
      </div>

      <Suspense fallback={<div className="h-[460px] animate-pulse rounded-3xl bg-[#f7f9f4]" />}>
        <ContactForm heading="Contacta con nosotros" />
      </Suspense>
    </article>
  );
}

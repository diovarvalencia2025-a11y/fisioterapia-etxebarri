import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ContactForm } from "@/components/sites/fisioterapia-etxebarri/ContactForm";

export const metadata: Metadata = {
  title: "Rehabilitación de lesiones en Etxebarri para que recuperes tu bienestar",
  description:
    "Tratamientos personalizados de rehabilitación de lesiones y masajes terapéuticos en Etxebarri.",
};

const HIGHLIGHTS = [
  "Rehabilitación de lesiones en Etxebarri para tu bienestar",
  "Rehabilitación de lesiones en Etxebarri con experiencia",
  "Rehabilitación de lesiones en Etxebarri con ayuda profesional",
  "Rehabilitación de lesiones en Etxebarri con resultados excelentes",
];

export default function RehabilitacionLesionesPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-8 px-4 py-14 sm:px-6">
      <header className="space-y-4">
        <h1 className="font-serif text-3xl font-semibold text-[#1e241b] sm:text-4xl">
          Rehabilitación de lesiones en Etxebarri para que recuperes tu bienestar
        </h1>
        <p className="text-base leading-relaxed text-[#52594e]">
          Dentro de la fisioterapia y rehabilitación, confía en la excelencia de{" "}
          <Link href="/" className="font-medium text-[#54820f] underline">
            Fisioterapia y Rehabilitación Etxebarri
          </Link>{" "}
          para la <strong>rehabilitación de lesiones en Etxebarri</strong>. Nuestro equipo
          altamente calificado se dedica a proporcionar tratamientos personalizados que te ayudarán
          a recuperar tu bienestar de manera efectiva y segura.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-[#1e241b]">
          Rehabilitación de lesiones en Etxebarri en Fisioterapia y Rehabilitación Etxebarri
        </h2>
        <p className="text-base leading-relaxed text-[#52594e]">
          En Fisioterapia y Rehabilitación Etxebarri comprendemos los desafíos asociados con las
          lesiones y entendemos lo crucial que es encontrar soluciones efectivas. Nos
          especializamos en ofrecer tratamientos de rehabilitación que se centran especialmente en
          la eficacia de los masajes para acelerar tu recuperación y mejorar significativamente tu
          calidad de vida.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="font-serif text-2xl font-semibold text-[#1e241b]">
          Recupérate Rápidamente con Nuestros Tratamientos de Rehabilitación en Etxebarri
        </h2>
        <p className="text-base leading-relaxed text-[#52594e]">
          Adoptamos un enfoque integral y personalizado en nuestros tratamientos de rehabilitación,
          poniendo un énfasis particular en la eficacia terapéutica de los masajes. Diseñados para
          abordar tus necesidades específicas, nuestros masajes terapéuticos no solo aceleran tu
          recuperación, sino que también ayudan a prevenir posibles complicaciones en el futuro.
        </p>
        <p className="text-base leading-relaxed text-[#52594e]">
          En Fisioterapia y Rehabilitación Etxebarri, tu bienestar es nuestra prioridad.{" "}
          <Link href="/contacto" className="font-medium text-[#54820f] underline">
            Agenda
          </Link>{" "}
          tu consulta hoy mismo y comienza tu viaje hacia una recuperación transformadora a través
          de nuestros tratamientos especializados de masajes terapéuticos.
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

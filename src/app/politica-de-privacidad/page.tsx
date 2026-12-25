import type { Metadata } from "next";
import { SITE_INFO } from "@/data/site-content";

export const metadata: Metadata = {
  title: "Política de privacidad",
  description: "Información legal y política de protección de datos.",
};

export default function PoliticaPrivacidadPage() {
  return (
    <article className="mx-auto max-w-4xl space-y-6 px-4 py-14 sm:px-6">
      <h1 className="font-serif text-3xl font-semibold text-[#1e241b] sm:text-4xl">
        Política de privacidad
      </h1>

      <p className="text-sm leading-relaxed text-[#52594e]">
        A los efectos del cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo, de 27
        de abril (GDPR), y la Ley Orgánica 3/2018, de Protección de Datos Personales y garantía de
        los derechos digitales de 5 de diciembre (LOPDGDD), se establece la siguiente información.
      </p>

      <section className="space-y-2 rounded-xl border border-[#dfe5d7] bg-[#f5f7f2] p-5 text-sm text-[#1e241b]">
        <h2 className="font-serif text-xl font-semibold">Responsable del tratamiento</h2>
        <p>
          <strong>Razón social:</strong> {SITE_INFO.legalName}
        </p>
        <p>
          <strong>NIF/CIF:</strong> {SITE_INFO.nif}
        </p>
        <p>
          <strong>Dirección:</strong> Calle Antonio Epalza 9, 48450 Etxebarri (Vizcaya)
        </p>
        <p>
          <strong>Correo:</strong> {SITE_INFO.email}
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1e241b]">Finalidad</h2>
        <p className="text-sm leading-relaxed text-[#52594e]">
          Se trata la información que nos facilitan las personas interesadas a través de cualquiera
          de los formularios puestos a su disposición en la página web, con el fin de gestionar el
          envío de la información que nos soliciten y dar respuesta a sus consultas o peticiones.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1e241b]">Legitimación</h2>
        <p className="text-sm leading-relaxed text-[#52594e]">
          Se solicita el consentimiento del interesado para el tratamiento de sus datos y la oferta
          prospectiva de productos y servicios.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="font-serif text-xl font-semibold text-[#1e241b]">Conservación y derechos</h2>
        <p className="text-sm leading-relaxed text-[#52594e]">
          Los datos personales proporcionados se conservarán mientras se mantenga la relación
          mercantil y no se solicite su supresión. Las personas interesadas tienen derecho a
          acceder a sus datos personales, rectificar los datos inexactos, solicitar su supresión,
          limitar u oponerse al tratamiento y solicitar la portabilidad de los mismos, dirigiéndose
          al Responsable en {SITE_INFO.address}.
        </p>
      </section>
    </article>
  );
}

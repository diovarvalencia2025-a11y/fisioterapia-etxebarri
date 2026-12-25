export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITE_INFO = {
  name: "Fisioterapia y Rehabilitación Etxebarri",
  fullName: "Centro de Fisioterapia y Rehabilitación Etxebarri",
  euName: "Fisioterapia eta Errehabilitazio Zentroa",
  legalName: "BIDART ARTETXE EGILIOR",
  nif: "78910764H",
  foundedYear: 2007,
  phone: "944 494 029",
  phoneHref: "tel:+34944494029",
  email: "fisioterapiaetxebarri@hotmail.com",
  emailHref: "mailto:fisioterapiaetxebarri@hotmail.com",
  address: "Calle Antonio Epalza, 9, 48450 Etxebarri, Bizkaia",
  shortAddress: "C/ Antonio Epalza, 9 · 48450 Etxebarri",
  sourceUrl: "https://www.fisioterapiaetxebarri.es/",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Calle+Antonio+Epalza+9+48450+Etxebarri+Bizkaia",
  mapsEmbedUrl:
    "https://www.openstreetmap.org/export/embed.html?bbox=-2.8995%2C43.2450%2C-2.8850%2C43.2525&layer=mapnik&marker=43.2487%2C-2.8923",
  hours: [
    { days: "Lun – Juev", slots: ["8:30 – 13:30", "16:00 – 20:00"] },
    { days: "Viernes", slots: ["8:30 – 13:30"] },
    { days: "Sáb – Dom", slots: ["Cerrado"] },
  ],
  insurers: [
    "IMQ",
    "L.A",
    "Caser",
    "Occident",
    "Aegon",
    "Verisalud",
    "Gestmedica",
  ],
  assets: {
    logo: `${BASE_PATH}/sites/fisioterapia-etxebarri/logo-etxebarri.png`,
    logoSm: `${BASE_PATH}/sites/fisioterapia-etxebarri/logo-etxebarri-sm.png`,
    logoEmblem: `${BASE_PATH}/sites/fisioterapia-etxebarri/logo-emblem.png`,
    heroBg: `${BASE_PATH}/sites/fisioterapia-etxebarri/hero-bg.jpg?v=2`,
    heroPopout: `${BASE_PATH}/sites/fisioterapia-etxebarri/hero-popout.png?v=4`,
    masajeCervical: `${BASE_PATH}/sites/fisioterapia-etxebarri/masaje-cervical.jpg`,
    electroterapiaRodilla: `${BASE_PATH}/sites/fisioterapia-etxebarri/electroterapia-rodilla.jpg`,
    masajeLumbar: `${BASE_PATH}/sites/fisioterapia-etxebarri/masaje-lumbar.jpg`,
    rehabilitacionPierna: `${BASE_PATH}/sites/fisioterapia-etxebarri/rehabilitacion-pierna.jpg`,
    salaClinica: `${BASE_PATH}/sites/fisioterapia-etxebarri/sala-clinica.jpg`,
  },
} as const;

export const NAV_LINKS = [
  { href: "/", label: "Inicio" },
  { href: "/servicios", label: "Tratamientos" },
  { href: "/contacto", label: "Contacto" },
] as const;

export const INTEREST_LINKS = [
  {
    href: "/es/clinica-de-fisioterapia-etxebarri",
    label: "Clínica de fisioterapia en Etxebarri",
  },
  {
    href: "/es/rehabilitacion-de-lesiones-etxebarri",
    label: "Rehabilitación de lesiones en Etxebarri",
  },
] as const;

export const HERO_BENEFITS = [
  { id: "dolor", label: "Alivio del dolor" },
  { id: "recuperacion", label: "Recuperación funcional" },
  { id: "salud", label: "Mejora tu salud" },
  { id: "atencion", label: "Atención personalizada" },
  { id: "bienestar", label: "Bienestar duradero" },
] as const;

export interface TreatmentItem {
  slug: string;
  number: string;
  eyebrow: string;
  title: string;
  shortTitle: string;
  summary: string;
  paragraphs: string[];
  highlights: string[];
  image: string;
  homeImage: string;
  alt: string;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    slug: "fisioterapia",
    number: "01",
    eyebrow: "Traumatología y deportiva",
    title: "Fisioterapia y rehabilitación",
    shortTitle: "Fisioterapia y rehabilitación",
    summary:
      "Más de 18 años de experiencia en rehabilitación traumatológica y deportiva para lesiones de todas las edades.",
    paragraphs: [
      "Tenemos más de 15 años de experiencia en fisioterapia y rehabilitación tanto traumatológica como deportiva de todo tipo de lesiones y para todas las edades.",
      "Diseñamos planes de recuperación individualizados orientados a recuperar tu movilidad, reducir el dolor y devolverte la seguridad en cada movimiento, incluyendo procesos postoperatorios.",
    ],
    highlights: [
      "Lesiones traumatológicas y deportivas",
      "Rehabilitación postoperatoria guiada",
      "Tratamiento adaptado a todas las edades",
    ],
    image: SITE_INFO.assets.rehabilitacionPierna,
    homeImage: SITE_INFO.assets.rehabilitacionPierna,
    alt: "Fisioterapeuta realizando rehabilitación de pierna y rodilla",
  },
  {
    slug: "masaje",
    number: "02",
    eyebrow: "Terapia manual",
    title: "Masaje terapéutico",
    shortTitle: "Masaje",
    summary:
      "Técnicas especializadas para liberar tensiones, mejorar la circulación y restaurar la función muscular.",
    paragraphs: [
      "Alivio y recuperación a través de técnicas especializadas. Nuestros fisioterapeutas expertos te guiarán en un proceso relajante y terapéutico diseñado para liberar tensiones, mejorar la circulación y restaurar la función muscular.",
      "Un enfoque cercano que no solo alivia el dolor agudo o crónico, sino que también ayuda a prevenir recaídas y sobrecargas.",
    ],
    highlights: [
      "Liberación de sobrecargas y contracturas",
      "Mejora de la circulación y movilidad",
      "Prevención de complicaciones futuras",
    ],
    image: SITE_INFO.assets.masajeLumbar,
    homeImage: SITE_INFO.assets.masajeCervical,
    alt: "Masaje terapéutico especializado en clínica",
  },
  {
    slug: "tecnologia",
    number: "03",
    eyebrow: "Tecnología de vanguardia",
    title: "Ondas de choque y magnetoterapia",
    shortTitle: "Ondas de choque y magnetoterapia",
    summary:
      "Sinergia terapéutica con equipos avanzados para acelerar la recuperación de lesiones musculoesqueléticas.",
    paragraphs: [
      "Las ondas de choque son eficaces en el tratamiento de lesiones musculoesqueléticas. Estimulan la región afectada, aumentan la circulación sanguínea, reducen la inflamación y favorecen la formación de nuevos vasos sanguíneos.",
      "La magnetoterapia utiliza campos magnéticos para estimular las células y mejorar los procesos biológicos a nivel celular. Esto genera una sinergia terapéutica que potencia la eficacia del tratamiento.",
      "La combinación de ambas terapias ofrece una solución integral para el tratamiento de lesiones musculoesqueléticas.",
    ],
    highlights: [
      "Reducción eficaz de la inflamación",
      "Estimulación de la regeneración celular",
      "Combinación integral de ambas terapias",
    ],
    image: SITE_INFO.assets.electroterapiaRodilla,
    homeImage: SITE_INFO.assets.electroterapiaRodilla,
    alt: "Aplicación de ondas de choque y electroterapia sobre rodilla",
  },
];

export const CLINIC_STATS = [
  { value: "2007", label: "Año de apertura en Etxebarri" },
  { value: "18+", label: "Años cuidando tu movilidad" },
  { value: "7+", label: "Aseguradoras concertadas" },
  { value: "3", label: "Áreas clínicas especializadas" },
] as const;

export const CARE_PROCESS = [
  {
    step: "01",
    title: "Valoración inicial",
    description:
      "Escuchamos tu caso, evaluamos el origen del dolor y revisamos tu movilidad para definir objetivos realistas desde la primera sesión.",
  },
  {
    step: "02",
    title: "Tratamiento a medida",
    description:
      "Combinamos terapia manual, masaje terapéutico, ondas de choque y magnetoterapia según lo que realmente necesita tu lesión.",
  },
  {
    step: "03",
    title: "Recuperación y prevención",
    description:
      "Acompañamos tu evolución hasta recuperar la función completa y te damos pautas claras para evitar recaídas.",
  },
] as const;

export const HOME_CONTENT = {
  introTitle: "Tu clínica de fisioterapia en Etxebarri",
  introLeadBefore: "En nuestro centro trabajamos desde 2007 para que recuperes tu movilidad, ",
  introLeadStrong: "reduzcas el dolor y vuelvas a disfrutar de tu vida.",
  introLeadAfter:
    " Contamos con un equipo profesional y las técnicas más avanzadas en fisioterapia y rehabilitación.",
  introCta: "Conoce nuestros tratamientos",
  treatmentsHeading: "Soluciones reales para cada etapa de tu recuperación",
  treatmentsSubheading:
    "Tres áreas especializadas integradas en una misma clínica en el centro de Etxebarri.",
  ctaTitle: "¿Preparado para recuperar la calidad de vida que mereces?",
  ctaSubtitle:
    "Llámanos o reserva tu cita online. Trabajamos con particulares y los principales seguros médicos privados.",
} as const;

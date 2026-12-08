export type Lang = "es" | "en";
export type Bi = { es: string; en: string };

export const t = (v: Bi, lang: Lang) => v[lang];
export const esTodo = (s: string) => s.trim().startsWith("TODO");

/** Ruta en el idioma pedido: "/folio/p01" → "/en/folio/p01". */
export function ruta(path: string, lang: Lang) {
  const limpio = path.replace(/^\/en(?=\/|$)/, "") || "/";
  return lang === "en" ? `/en${limpio === "/" ? "/" : limpio}` : limpio;
}

export const ui = {
  es: {
    portal: "Portal de transparencia activa",
    saltar: "Saltar al contenido",
    descargarCv: "Descargar CV",
    descargarVerbo: "Descargar",
    otroIdioma: "English",
    menu: ["Antecedentes", "Folios", "Trayectoria", "Solicitudes"],
    anclas: ["antecedentes", "folios", "trayectoria", "solicitudes"],
    titular: "Titular",
    ubicacion: "Ubicación",
    ambito: "Ámbito",
    actualizado: "Última actualización",
    bajada:
      "Este portal publica de oficio lo que he construido, en qué estado está y qué hice yo en cada caso.",
    tarjeta: "La tarjeta impresa en 3D que trae a esta página. Su QR apunta a pedrorojas.cl.",
    tarjetaStl: "Descargar modelo para imprimir (STL)",
    foliosIntro: "Cada proyecto tiene un folio. Los tres primeros están impresos como chips en la tarjeta.",
    colFolio: "Folio",
    colNombre: "Proyecto",
    colMateria: "Materia",
    colEstado: "Estado",
    enTarjeta: "en la tarjeta",
    trayectoriaIntro: "Experiencia y formación. La versión completa está en el CV.",
    verCv: "Ver CV completo",
    solicitudesIntro:
      "Las solicitudes de información se reciben por correo. No hay formulario ni número de ingreso: respondo yo.",
    correo: "Correo",
    pie: "Portal personal. No es un organismo público y no pretende serlo.",
    fuente: "Código fuente del sitio y de la tarjeta",
    // ficha
    volver: "Todos los folios",
    materia: "Materia",
    rol: "Rol del titular",
    estado: "Estado",
    periodo: "Período",
    resumen: "Resumen",
    antecedentes: "Antecedentes técnicos",
    enlaces: "Enlaces",
    sinEnlaces: "Sin enlaces públicos.",
    anterior: "Folio anterior",
    siguiente: "Folio siguiente",
    pendiente: "Pendiente",
    // cv
    perfil: "Perfil",
    experiencia: "Experiencia",
    proyectos: "Proyectos",
    habilidades: "Habilidades",
    idiomas: "Idiomas",
    educacion: "Educación",
    intereses: "Intereses",
    pdf: "Descargar PDF",
    imprimir: "Versión web del CV. El PDF tiene el mismo contenido.",
  },
  en: {
    portal: "Proactive transparency portal",
    saltar: "Skip to content",
    descargarCv: "Download CV",
    descargarVerbo: "Download",
    otroIdioma: "Español",
    menu: ["Background", "Records", "Track record", "Requests"],
    anclas: ["antecedentes", "folios", "trayectoria", "solicitudes"],
    titular: "Holder",
    ubicacion: "Location",
    ambito: "Scope",
    actualizado: "Last updated",
    bajada: "This portal discloses, unprompted, what I have built, where it stands and what my part was.",
    tarjeta: "The 3D-printed card that brings people here. Its QR code points to pedrorojas.cl.",
    tarjetaStl: "Download printable model (STL)",
    foliosIntro: "Each project has a record number. The first three are printed as chips on the card.",
    colFolio: "Record",
    colNombre: "Project",
    colMateria: "Subject",
    colEstado: "Status",
    enTarjeta: "on the card",
    trayectoriaIntro: "Experience and education. The full version is in the CV.",
    verCv: "See full CV",
    solicitudesIntro:
      "Information requests are received by email. No form, no ticket number: I answer them myself.",
    correo: "Email",
    pie: "Personal portal. Not a public body, and not pretending to be one.",
    fuente: "Source code for this site and the card",
    volver: "All records",
    materia: "Subject",
    rol: "Holder's role",
    estado: "Status",
    periodo: "Period",
    resumen: "Summary",
    antecedentes: "Technical background",
    enlaces: "Links",
    sinEnlaces: "No public links.",
    anterior: "Previous record",
    siguiente: "Next record",
    pendiente: "Pending",
    perfil: "Profile",
    experiencia: "Experience",
    proyectos: "Projects",
    habilidades: "Skills",
    idiomas: "Languages",
    educacion: "Education",
    intereses: "Interests",
    pdf: "Download PDF",
    imprimir: "Web version of the CV. The PDF has the same content.",
  },
} as const;

export const estados = {
  vigente: { es: "Vigente", en: "In force", nota: { es: "En uso o publicado.", en: "In use or released." } },
  "en-tramite": { es: "En trámite", en: "In progress", nota: { es: "En desarrollo.", en: "Under development." } },
  sustituido: {
    es: "Sustituido",
    en: "Superseded",
    nota: { es: "Reemplazado por una versión posterior.", en: "Replaced by a later version." },
  },
  pendiente: {
    es: "Por confirmar",
    en: "To be confirmed",
    nota: { es: "Falta confirmar su estado.", en: "Its status is not confirmed yet." },
  },
} as const;

export const pdfCv = (lang: Lang) => (lang === "es" ? "/pedro-rojas-cv.pdf" : "/pedro-rojas-cv-en.pdf");

/**
 * Configuración de la marca y de los canales de venta de Todobaratook.
 *
 * ⚠️ DEMO: el número de WhatsApp apunta al número de Luis para poder probar
 * el flujo sin molestar al dueño. Antes de entregar hay que reemplazarlo por
 * el número real de Todobaratook.
 *
 * Formato: código de país + área sin el 0 + 9 + número sin el 15.
 */
export const WHATSAPP = {
  minorista: "5491133784160",
  mayorista: "5491133784160",
} as const;

export const TEL_MAYORISTA_VISIBLE = "+54 9 11 3378-4160";

export const MARCA = {
  nombre: "Todobaratook",
  tagline: "Moda, bikinis y prendas al mejor precio · Envíos a todo el país",
  descripcion:
    "Envíos a todo el país por Vía Cargo, Correo Argentino y Andreani (otros transportes +$3.000). Costo de embalaje $5.000 (incluye bolsa de despacho, cinta y cadete). Punto de encuentro en Flores: Martes, Jueves y Sábados de 13 a 15 hs (avisar un día antes).",
  ubicacion: "Flores, CABA · Argentina",
  direccion: "Punto de encuentro en Flores · Envíos a todo el país",
  tiktok: "https://www.tiktok.com/@todobaratook2?_r=1&_t=ZM-92oH0bUyiyW",
  instagram: "",
  facebook: "",
  email: "ventas@todobaratook.com.ar",
} as const;

/** Monto mínimo de compra en pesos ARS. */
export const COMPRA_MINIMA_ARS = 30000;

/** Costo de embalaje y despacho (bolsa, cinta y cadete). */
export const COSTO_EMBALAJE_ARS = 5000;

/** Adicional por otros transportes fuera de Vía Cargo / Correo Argentino / Andreani. */
export const COSTO_OTRO_TRANSPORTE_ARS = 3000;

/**
 * Imágenes de fondo (en /public) detrás de algunas secciones. Vacío = sin fondo.
 */
export const FONDOS = {
  destacados: "",
  productos: "",
  compras: "",
} as const;

/**
 * Promos / ofertas del carrusel del inicio. Vacío = no se muestra la sección.
 * (Luis sube la imagen promo nueva después desde el repo o el panel).
 */
export const PROMOS: { imagen: string; titulo: string; link: string }[] = [
  {
    imagen: "promos/tiktok-live.jpg",
    titulo: "Mirá nuestros Lives en TikTok",
    link: "https://www.tiktok.com/@todobaratook2?_r=1&_t=ZM-92oH0bUyiyW",
  },
];

export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export const SITIO =
  process.env.NEXT_PUBLIC_SITIO ?? "http://localhost:3000";

"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Logo } from "@/components/Logo";
import { TemaToggle } from "@/components/TemaToggle";
import { BASE_PATH, COMPRA_MINIMA_ARS, COSTO_EMBALAJE_ARS, COSTO_OTRO_TRANSPORTE_ARS, MARCA, WHATSAPP } from "@/lib/config";
import { precio } from "@/lib/formato";

const DIAS_HORARIO = [
  { dia: "Martes", estado: "Flores", hora: "13:00 a 15:00 hs" },
  { dia: "Jueves", estado: "Flores", hora: "13:00 a 15:00 hs" },
  { dia: "Sábado", estado: "Flores", hora: "13:00 a 15:00 hs" },
  { dia: "Lun / Mié / Vie", estado: "Envíos", hora: "Todo el país" },
];

type SeccionAcordeon = "horario" | "descripcion" | "redes" | null;

export function HeroPerfilMovil() {
  const [verMasAbierto, setVerMasAbierto] = useState(false);
  const [seccionAbierta, setSeccionAbierta] = useState<SeccionAcordeon>("redes");
  const [copiado, setCopiado] = useState(false);

  const toggleSeccion = (sec: Exclude<SeccionAcordeon, null>) => {
    setSeccionAbierta((actual) => (actual === sec ? null : sec));
  };

  const compartir = async () => {
    const url = typeof window !== "undefined" ? window.location.href : "";
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: MARCA.nombre,
          text: MARCA.tagline,
          url,
        });
        return;
      } catch {
        // Usuario canceló o no disponible; pasamos al copiado.
      }
    }
    if (typeof navigator !== "undefined" && navigator.clipboard && url) {
      try {
        await navigator.clipboard.writeText(url);
        setCopiado(true);
        setTimeout(() => setCopiado(false), 2000);
      } catch {
        // Sin permisos de portapapeles.
      }
    }
  };

  return (
    <section className="md:hidden bg-background text-foreground">
      {/* BANNER SUPERIOR (foto completa de TikTok Live; al tocar abre el TikTok del dueño) */}
      <div className="relative w-full overflow-hidden bg-black">
        <a
          href={MARCA.tiktok}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mirá nuestros Lives en TikTok"
          className="block w-full"
        >
          <Image
            src={`${BASE_PATH}/promos/tiktok-live.jpg`}
            alt={`TikTok Live ${MARCA.nombre}`}
            width={1200}
            height={1200}
            priority
            className="block h-auto w-full pb-4"
          />
        </a>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/25 via-transparent to-black/35" />

        {/* Botones flotantes arriba a la derecha (Compartir + Tema claro/oscuro) */}
        <div className="absolute right-3 top-3 z-10 flex items-center gap-2">
          <button
            type="button"
            onClick={compartir}
            aria-label="Compartir catálogo"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-borde bg-superficie/90 text-foreground shadow-md backdrop-blur-sm transition-colors hover:border-acento hover:text-acento"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="18" cy="5" r="3" />
              <circle cx="6" cy="12" r="3" />
              <circle cx="18" cy="19" r="3" />
              <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
            </svg>
          </button>

          <TemaToggle className="flex h-9 w-9 items-center justify-center rounded-full border border-acento/40 bg-superficie/90 text-acento shadow-md backdrop-blur-sm transition-colors hover:bg-acento hover:text-black" />
        </div>

        {copiado && (
          <div className="absolute left-3 top-3 z-10 rounded-full border border-acento/50 bg-superficie/95 px-3 py-1 text-[11px] font-semibold text-acento shadow">
            Link copiado
          </div>
        )}
      </div>

      {/* TARJETA DE PERFIL SUPERPUESTA */}
      <div className="relative -mt-5 rounded-t-3xl border-t border-borde bg-background px-4 pb-5">
        {/* Botón "Ver Más" a la derecha, debajo de la línea de corte */}
        <button
          type="button"
          onClick={() => {
            setSeccionAbierta("redes");
            setVerMasAbierto(true);
          }}
          className="absolute right-4 top-3 rounded-xl bg-acento px-3.5 py-1.5 text-xs font-bold text-black shadow transition-transform active:scale-95"
        >
          Ver Más
        </button>

        {/* Logo circular centrado justo en el punto medio de la línea de corte */}
        <div className="pointer-events-none -mt-12 mb-3 flex justify-center">
          <div className="pointer-events-auto flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border-2 border-acento bg-white shadow-xl ring-4 ring-background">
            <Logo alto={92} />
          </div>
        </div>

        {/* Datos principales de la tienda */}
        <div className="space-y-1.5 text-center">
          <h1 className="text-2xl font-black uppercase tracking-tight text-foreground">
            {MARCA.nombre}
          </h1>

          <p className="text-xs text-tenue">
            {MARCA.direccion} · {MARCA.ubicacion}
          </p>

          <p className="text-xs text-foreground/90">
            <span className="font-bold text-acento">Abierto</span>
            <span className="mx-1.5 text-tenue">·</span>
            <span>Mar, Jue y Sáb 13 a 15 hs</span>
          </p>

          <p className="mx-auto max-w-xs pt-1 text-xs leading-relaxed text-tenue">
            Compra mínima {precio(COMPRA_MINIMA_ARS)} · Vía Cargo, Correo Argentino y Andreani
          </p>
        </div>
      </div>

      {/* MODAL "MÁS SOBRE TIENDA" CON ACORDEONES */}
      {verMasAbierto &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
            onClick={() => setVerMasAbierto(false)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-label={`Más sobre ${MARCA.nombre}`}
              className="max-h-[85dvh] w-full max-w-sm overflow-y-auto rounded-3xl border border-borde bg-superficie p-5 text-foreground shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Encabezado */}
              <div className="mb-4 flex items-center justify-between gap-3">
                <h2 className="text-base font-extrabold text-foreground">
                  Más sobre {MARCA.nombre}
                </h2>
                <button
                  type="button"
                  onClick={() => setVerMasAbierto(false)}
                  aria-label="Cerrar información"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-acento/50 bg-background text-sm font-bold text-acento"
                >
                  ✕
                </button>
              </div>

              {/* Tarjeta de estado */}
              <div className="mb-3 rounded-xl border border-borde bg-background px-3.5 py-2.5 text-xs text-foreground/90">
                <span className="font-bold">{MARCA.nombre}</span> · Punto de encuentro{" "}
                <span className="font-bold text-acento">Flores</span> (Mar, Jue y Sáb 13 a 15 hs · avisar 1 día antes)
              </div>

              {/* Acordeón 1: Horario */}
              <div className="border-b border-borde">
                <button
                  type="button"
                  onClick={() => toggleSeccion("horario")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="text-acento" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                    Horario
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`text-tenue transition-transform ${seccionAbierta === "horario" ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {seccionAbierta === "horario" && (
                  <div className="mb-3 divide-y divide-borde/60 rounded-xl border border-borde bg-background px-3">
                    {DIAS_HORARIO.map((item) => (
                      <div key={item.dia} className="flex items-center justify-between py-2 text-xs">
                        <span className="font-medium text-foreground">{item.dia}</span>
                        <span className="rounded-md bg-acento/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-acento">
                          {item.estado}
                        </span>
                        <span className="text-tenue">{item.hora}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Acordeón 2: Descripción */}
              <div className="border-b border-borde">
                <button
                  type="button"
                  onClick={() => toggleSeccion("descripcion")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="text-acento" aria-hidden="true">
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 16v-4M12 8h.01" />
                    </svg>
                    Descripción
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`text-tenue transition-transform ${seccionAbierta === "descripcion" ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {seccionAbierta === "descripcion" && (
                  <div className="mb-3 space-y-2 rounded-xl border border-borde bg-background p-3 text-xs leading-relaxed text-tenue">
                    <p>
                      <strong className="text-foreground">Envíos a todo el país:</strong> Vía Cargo, Correo Argentino y Andreani. Otros transportes tienen un costo adicional de {precio(COSTO_OTRO_TRANSPORTE_ARS)}.
                    </p>
                    <p>
                      <strong className="text-foreground">Embalaje:</strong> {precio(COSTO_EMBALAJE_ARS)} (incluye bolsa de despacho, cinta y cadete).
                    </p>
                    <p>
                      <strong className="text-foreground">Punto de encuentro en Flores:</strong> Martes, Jueves y Sábados de 13 a 15 hs (avisar un día antes).
                    </p>
                    <p className="font-semibold text-acento">
                      Compra mínima: {precio(COMPRA_MINIMA_ARS)} sin excepción.
                    </p>
                  </div>
                )}
              </div>

              {/* Acordeón 3: Redes sociales */}
              <div>
                <button
                  type="button"
                  onClick={() => toggleSeccion("redes")}
                  className="flex w-full items-center justify-between py-3.5 text-left text-sm font-bold text-foreground"
                >
                  <span className="flex items-center gap-2.5">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="text-acento" aria-hidden="true">
                      <circle cx="18" cy="5" r="3" />
                      <circle cx="6" cy="12" r="3" />
                      <circle cx="18" cy="19" r="3" />
                      <path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98" />
                    </svg>
                    Redes sociales
                  </span>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className={`text-tenue transition-transform ${seccionAbierta === "redes" ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>

                {seccionAbierta === "redes" && (
                  <div className="divide-y divide-borde/60 rounded-xl border border-borde bg-background">
                    <a
                      href={MARCA.tiktok}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-3 text-xs font-semibold text-foreground transition-colors hover:text-acento"
                    >
                      <span className="flex items-center gap-3">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" className="text-acento" aria-hidden="true">
                          <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.76 1.5V6.87a4.8 4.8 0 0 1-1-.18Z" />
                        </svg>
                        TikTok (@todobaratook2)
                      </span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-tenue" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                      </svg>
                    </a>

                    <a
                      href={`https://wa.me/${WHATSAPP.minorista}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-3.5 py-3 text-xs font-semibold text-foreground transition-colors hover:text-acento"
                    >
                      <span className="flex items-center gap-3">
                        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-acento" aria-hidden="true">
                          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                        </svg>
                        WhatsApp
                      </span>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-tenue" aria-hidden="true">
                        <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3" />
                      </svg>
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}

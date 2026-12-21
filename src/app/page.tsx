import Link from "next/link";
import Image from "next/image";
import { productos } from "@/data/productos";
import { Catalogo } from "@/components/Catalogo";
import { ComoComprar } from "@/components/ComoComprar";
import { Separador } from "@/components/Separador";
import { SeccionConFondo } from "@/components/SeccionConFondo";
import { PromosCarrusel } from "@/components/PromosCarrusel";
import { HeroPerfilMovil } from "@/components/HeroPerfilMovil";
import { BASE_PATH, COMPRA_MINIMA_ARS, FONDOS, MARCA } from "@/lib/config";
import { precio } from "@/lib/formato";

const BENEFICIOS = [
  {
    titulo: "COMPRA MÍNIMA",
    sub: precio(COMPRA_MINIMA_ARS),
    icon: (
      <svg className="w-5 h-5 text-acento" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
      </svg>
    ),
  },
  {
    titulo: "ENVÍOS",
    sub: "VÍA CARGO · CORREO · ANDREANI",
    icon: (
      <svg className="w-5 h-5 text-acento" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 4H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-2m-4-1v8m0 0l3-3m-3 3L9 8" />
      </svg>
    ),
  },
  {
    titulo: "RETIRO EN FLORES",
    sub: "MAR, JUE Y SÁB · 13 A 15 HS",
    icon: (
      <svg className="w-5 h-5 text-acento" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
  },
];

const TEXTOS_CINTA = [
  "TODOBARATOOK",
  `COMPRA MÍNIMA ${precio(COMPRA_MINIMA_ARS)}`,
  "ENVÍOS A TODO EL PAÍS",
  "RETIRO EN FLORES · MAR, JUE Y SÁB",
  "PEDIDOS POR WHATSAPP",
];

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee-loop {
          display: flex;
          width: max-content;
          animation: marquee 25s linear infinite;
        }
      `}</style>

      {/* HERO PERFIL MÓVIL (estilo catálogo móvil; en PC se mantiene el hero original) */}
      <HeroPerfilMovil />

      {/* HERO PRINCIPAL (PC) */}
      <section className="relative hidden md:flex w-full min-h-[82vh] bg-background text-foreground overflow-hidden items-center">
        <div className="relative z-20 mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8 py-10 lg:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-5 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-superficie border border-borde px-3 py-1 text-xs text-tenue">
                <span className="h-2 w-2 rounded-full bg-acento animate-pulse" />
                <span className="font-medium tracking-wide uppercase text-[11px]">
                  {MARCA.nombre} · ENVÍOS A TODO EL PAÍS
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black uppercase tracking-tight leading-[0.95] text-foreground">
                TODOBARATOOK <br />
                MODA &amp; PRENDAS <br />
                <span className="text-acento">AL MEJOR PRECIO</span>
              </h1>

              <p className="max-w-xl text-tenue text-sm sm:text-base leading-relaxed">
                Compra mínima {precio(COMPRA_MINIMA_ARS)}. Envíos por Vía Cargo, Correo Argentino y Andreani a todo el país, o retiro en Flores (Mar, Jue y Sáb de 13 a 15 hs).
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#catalogo"
                  className="inline-flex h-12 items-center justify-center rounded-none bg-acento px-6 text-sm font-bold uppercase tracking-wider text-black transition-transform hover:scale-[1.02] active:scale-95"
                >
                  VER CATÁLOGO →
                </a>
              </div>

              <div className="border-t border-borde pt-6 mt-8" />

              <div className="grid grid-cols-3 gap-4 pt-2">
                {BENEFICIOS.map((b) => (
                  <div key={b.titulo} className="space-y-1">
                    <div className="mb-2">{b.icon}</div>
                    <p className="text-[11px] font-semibold text-tenue uppercase tracking-wider">
                      {b.titulo}
                    </p>
                    <p className="text-xs font-black uppercase text-foreground tracking-wide">
                      {b.sub}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 flex justify-center lg:-mr-10 xl:-mr-16">
              <a
                href={MARCA.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mirá nuestros Lives en TikTok"
                className="relative block h-[420px] lg:h-[540px] w-full overflow-hidden transition-transform hover:scale-[1.01]"
              >
                <Image
                  src={`${BASE_PATH}/promos/tiktok-live.jpg`}
                  alt={`TikTok Live ${MARCA.nombre}`}
                  fill
                  sizes="(min-width: 1024px) 58vw, 100vw"
                  priority
                  className="object-cover object-center"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-background via-background/60 to-transparent" />
                <div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-12 bg-gradient-to-b from-background to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-background to-transparent" />
              </a>
            </div>
          </div>
        </div>

        <div className="hidden lg:block absolute right-4 top-1/2 -translate-y-1/2 rotate-90 origin-right text-[10px] font-bold tracking-[0.4em] text-tenue/50 uppercase select-none z-30 pointer-events-none">
          ESTILO · COMODIDAD · ACTITUD
        </div>
      </section>

      {/* CINTA DESPLAZABLE */}
      <div className="bg-acento text-black py-2 md:py-3.5 overflow-hidden select-none">
        <div className="animate-marquee-loop whitespace-nowrap flex items-center gap-6 md:gap-8 text-xs md:text-sm font-black uppercase tracking-wider">
          {[...TEXTOS_CINTA, ...TEXTOS_CINTA, ...TEXTOS_CINTA, ...TEXTOS_CINTA].map((texto, i) => (
            <span key={i} className="flex items-center gap-8">
              <span>{texto}</span>
              <span className="text-black/60 text-xs">✦</span>
            </span>
          ))}
        </div>
      </div>

      <Separador />

      <PromosCarrusel />

      <Separador />

      {/* CATÁLOGO COMPLETO CON BUSCADOR, CATEGORÍAS Y MODAL */}
      <SeccionConFondo fondo={FONDOS.destacados} className="px-4 py-16 sm:px-6">
        <div id="catalogo" className="mx-auto max-w-7xl scroll-mt-20">
          <div>
            <p className="mb-1 text-xs font-semibold uppercase tracking-[0.2em] text-acento">
              EL CATÁLOGO
            </p>
            <h2 className="text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
              NUESTRAS PRENDAS
            </h2>
            <p className="mt-1.5 text-xs font-bold text-tenue">
              Compra mínima {precio(COMPRA_MINIMA_ARS)} · Armá tu pedido y envialo por WhatsApp
            </p>
          </div>

          <Catalogo productos={productos} />
        </div>
      </SeccionConFondo>

      <Separador />

      <ComoComprar />
    </>
  );
}

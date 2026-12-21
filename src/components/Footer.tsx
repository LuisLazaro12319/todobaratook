import { COMPRA_MINIMA_ARS, COSTO_EMBALAJE_ARS, MARCA } from "@/lib/config";
import { precio } from "@/lib/formato";
import { Logo } from "@/components/Logo";

/**
 * Bandera argentina dibujada a mano.
 *
 * No se usa el emoji 🇦🇷 porque Windows no dibuja las banderas: en vez de la
 * bandera muestra las letras "AR", y la mayoría de los clientes de escritorio
 * están en Windows.
 */
function BanderaArgentina() {
  return (
    <svg
      width="18"
      height="12"
      viewBox="0 0 27 18"
      className="inline-block align-[-1px] rounded-[2px]"
      aria-label="Argentina"
      role="img"
    >
      <rect width="27" height="18" fill="#fff" />
      <rect width="27" height="6" fill="#75AADB" />
      <rect y="12" width="27" height="6" fill="#75AADB" />
      <circle cx="13.5" cy="9" r="2.1" fill="#F6B40E" />
    </svg>
  );
}

function IconoTikTok() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.81a8.26 8.26 0 0 0 4.76 1.5V6.87a4.8 4.8 0 0 1-1-.18Z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-borde pb-16 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <Logo alto={52} />
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-tenue">
            {MARCA.descripcion}
          </p>
        </div>

        <div className="text-sm">
          <h3 className="mb-3 font-medium">Envíos y Retiros</h3>
          <p className="text-tenue">Punto de encuentro: Flores (Mar, Jue y Sáb 13 a 15 hs · avisar 1 día antes)</p>
          <p className="mt-2 text-tenue">Vía Cargo · Correo Argentino · Andreani (otros +$3.000)</p>
          <p className="mt-2 text-tenue">Embalaje y cadete: {precio(COSTO_EMBALAJE_ARS)} · Mínimo {precio(COMPRA_MINIMA_ARS)}</p>
          <p className="mt-3 text-tenue">
            Envíos a todo el país <BanderaArgentina />
          </p>
        </div>

        <div className="text-sm">
          <h3 className="mb-3 font-medium uppercase tracking-wide">
            Seguinos en TikTok
          </h3>

          <div className="flex gap-3">
            <a
              href={MARCA.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok de Todobaratook"
              className="inline-flex h-11 items-center gap-2.5 border border-borde px-4 text-xs font-bold uppercase tracking-wider text-foreground transition-colors hover:border-acento hover:bg-acento hover:text-black"
            >
              <IconoTikTok />
              @todobaratook2
            </a>
          </div>

          <p className="mt-5 text-tenue">
            Email:{" "}
            <a
              href={`mailto:${MARCA.email}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {MARCA.email}
            </a>
          </p>
        </div>
      </div>

      <div className="border-t border-borde px-4 py-5 text-center text-xs text-tenue sm:px-6">
        Demo de sitio web · {MARCA.nombre} · Productos y precios de ejemplo
      </div>
    </footer>
  );
}

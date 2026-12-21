/**
 * Monograma editorial Blanco y Negro "TB OK" para Todobaratook.
 */
export function Logo({ alto = 40 }: { alto?: number }) {
  return (
    <span
      className="inline-flex shrink-0 flex-col items-center justify-center rounded-full bg-white text-black"
      style={{ height: alto, width: alto }}
      aria-hidden="true"
    >
      <span
        className="font-serif font-bold leading-none tracking-tighter"
        style={{ fontSize: Math.round(alto * 0.44) }}
      >
        TB
      </span>
      <span
        className="font-sans font-semibold leading-none tracking-widest"
        style={{ fontSize: Math.max(7, Math.round(alto * 0.16)) }}
      >
        OK
      </span>
    </span>
  );
}

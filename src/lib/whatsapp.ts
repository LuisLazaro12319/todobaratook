import {
  COMPRA_MINIMA_ARS,
  COSTO_EMBALAJE_ARS,
  COSTO_OTRO_TRANSPORTE_ARS,
  MARCA,
  WHATSAPP,
} from "@/lib/config";
import { precio } from "@/lib/formato";
import type { Modo, Producto } from "@/lib/types";

type LineaPedido = {
  producto: Producto;
  talle: string;
  color: string;
  cantidad: number;
  unitario: number;
  subtotal: number;
};

type DatosCliente = {
  nombre?: string;
  direccion?: string;
  entrega?: string;
};

/**
 * Arma el texto del pedido y devuelve el link de WhatsApp ya listo.
 */
export function linkPedido(
  lineas: LineaPedido[],
  _modo: Modo,
  total: number,
  datos?: DatosCliente,
): string {
  const encabezado = `¡Hola ${MARCA.nombre}! Quiero hacer un *pedido*`;

  const detalle = lineas
    .map(
      (l) =>
        `• ${l.producto.nombre}\n  Talle ${l.talle} · ${l.color} · x${l.cantidad}` +
        `\n  ${precio(l.unitario)} c/u = ${precio(l.subtotal)}`,
    )
    .join("\n\n");

  const unidades = lineas.reduce((acc, l) => acc + l.cantidad, 0);

  const esRetiroFlores = datos?.entrega?.includes("Flores") ?? false;
  const esOtroTransporte = datos?.entrega?.includes("otro transporte") ?? false;

  const extras: string[] = [];
  if (!esRetiroFlores) {
    extras.push(`Embalaje y despacho: ${precio(COSTO_EMBALAJE_ARS)}`);
  }
  if (esOtroTransporte) {
    extras.push(`Otro transporte: ${precio(COSTO_OTRO_TRANSPORTE_ARS)}`);
  }

  const totalFinal =
    total +
    (!esRetiroFlores ? COSTO_EMBALAJE_ARS : 0) +
    (esOtroTransporte ? COSTO_OTRO_TRANSPORTE_ARS : 0);

  const datosExtra = [
    datos?.nombre?.trim() ? `Nombre: ${datos.nombre.trim()}` : "",
    datos?.direccion?.trim() ? `Dirección / Localidad: ${datos.direccion.trim()}` : "",
    datos?.entrega?.trim() ? `Entrega: ${datos.entrega.trim()}` : "",
  ]
    .filter(Boolean)
    .join("\n");

  const bloqueCliente = datosExtra ? `\n\n${datosExtra}` : "";
  const bloqueExtras = extras.length > 0 ? `\n${extras.join("\n")}` : "";

  const cierre =
    `Subtotal prendas: ${precio(total)} (${unidades} ${unidades === 1 ? "prenda" : "prendas"})` +
    bloqueExtras +
    `\nTotal estimado: *${precio(totalFinal)}*\n` +
    `Compra mínima (${precio(COMPRA_MINIMA_ARS)}): ✅` +
    `${bloqueCliente}\n\nQuedo atento para coordinar pago y entrega.`;

  const mensaje = `${encabezado}\n\n${detalle}\n\n${cierre}`;
  return `https://wa.me/${WHATSAPP.minorista}?text=${encodeURIComponent(mensaje)}`;
}

/** Link para consultar por un producto puntual, desde la ficha. */
export function linkConsulta(producto: Producto, _modo: Modo): string {
  const mensaje = `¡Hola ${MARCA.nombre}! Quería consultar por *${producto.nombre}*.`;
  return `https://wa.me/${WHATSAPP.minorista}?text=${encodeURIComponent(mensaje)}`;
}

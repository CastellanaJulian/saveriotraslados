import { rutas, rutaPorSlug, tituloTraslado } from "@/config/rutas";
import { sitio } from "@/config/sitio";
import { precioReferencia } from "@/lib/frecuentes";
import { formatoPrecio } from "@/lib/cotizar";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen al compartir cada página de destino (WhatsApp, redes): destino y precio desde CABA.
export const alt = `Traslado con ${sitio.nombre}`;
export const size = tamanoOg;
export const contentType = "image/png";

export function generateStaticParams() {
  return rutas.map((r) => ({ slug: r.slug }));
}

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const r = rutaPorSlug((await params).slug)!;
  const { precio } = precioReferencia(r);
  return imagenOg({
    titulo: tituloTraslado(r),
    linea: `Desde ${formatoPrecio(precio)}${r.origen ? " · peajes incluidos" : " saliendo de CABA"}`,
  });
}

import { rutaEnPorSlug, rutaEs, rutasEn } from "@/config/rutas-en";
import { sitio } from "@/config/sitio";
import { precioReferencia } from "@/lib/frecuentes";
import { formatoPrecio } from "@/lib/cotizar";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen al compartir cada página en inglés: título y precio desde la ciudad.
export const alt = `Airport transfer with ${sitio.nombre}`;
export const size = tamanoOg;
export const contentType = "image/png";

export function generateStaticParams() {
  return rutasEn.map((r) => ({ slug: r.slug }));
}

export default async function Imagen({ params }: { params: Promise<{ slug: string }> }) {
  const r = rutaEnPorSlug((await params).slug)!;
  const es = rutaEs(r);
  const { precio } = precioReferencia(es);
  return imagenOg({
    titulo: r.titulo,
    linea: `From ${formatoPrecio(precio, "en")}${es.origen ? " · tolls included" : " from the city"}`,
  });
}

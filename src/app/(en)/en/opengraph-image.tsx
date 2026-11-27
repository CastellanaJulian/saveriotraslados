import { sitio } from "@/config/sitio";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen al compartir la versión en inglés.
export const alt = `${sitio.nombre}: airport transfers in Buenos Aires`;
export const size = tamanoOg;
export const contentType = "image/png";

export default function Imagen() {
  return imagenOg({ titulo: "Ezeiza & Aeroparque transfers", linea: "Get a quote now · Pay in pesos or US dollars" });
}

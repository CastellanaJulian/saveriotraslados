import { sitio } from "@/config/sitio";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen que se ve al compartir el link (WhatsApp, redes) y miniatura en Google.
export const alt = `${sitio.nombre}: traslados a Ezeiza, Aeroparque y el interior`;
export const size = tamanoOg;
export const contentType = "image/png";

export default function Imagen() {
  return imagenOg({ titulo: "Traslados a Ezeiza y Aeroparque", linea: "Cotizá ahora · CABA y Gran Buenos Aires" });
}

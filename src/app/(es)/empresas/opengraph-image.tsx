import { sitio } from "@/config/sitio";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen al compartir /empresas.
export const alt = `Traslados para empresas con ${sitio.nombre}`;
export const size = tamanoOg;
export const contentType = "image/png";

export default function Imagen() {
  return imagenOg({ titulo: "Traslados para empresas", linea: "Aeropuertos · Hoteles · Interior · Factura C" });
}

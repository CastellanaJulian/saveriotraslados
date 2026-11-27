import { sitio } from "@/config/sitio";
import { tarifasFijas } from "@/config/tarifas";
import { formatoPrecio } from "@/lib/cotizar";
import { imagenOg, tamanoOg } from "@/lib/og";

// Imagen al compartir /tarifas (WhatsApp, redes).
export const alt = `Tarifas de ${sitio.nombre}`;
export const size = tamanoOg;
export const contentType = "image/png";

const precio = (id: string) => formatoPrecio(tarifasFijas.find((t) => t.id === id)!.precio);

export default function Imagen() {
  return imagenOg({
    titulo: "Tarifas aproximadas",
    linea: `Ezeiza desde ${precio("ezeiza")} · Aeroparque desde ${precio("aeroparque")}`,
  });
}

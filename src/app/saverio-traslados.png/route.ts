import { imagenOg, ogInicio } from "@/lib/og";

// Imagen fija para el JSON-LD (URL estable, a diferencia de opengraph-image que lleva sufijo).
export const dynamic = "force-static";

export function GET() {
  return imagenOg(ogInicio);
}

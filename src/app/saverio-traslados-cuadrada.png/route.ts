import { imagenOg, ogInicio } from "@/lib/og";

// Versión cuadrada para la miniatura de Google (va primera en el JSON-LD del negocio).
export const dynamic = "force-static";

export function GET() {
  return imagenOg({ ...ogInicio, formato: "cuadrado" });
}

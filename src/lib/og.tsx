import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { sitio } from "@/config/sitio";

// Imagen al compartir (WhatsApp, redes) y miniatura en Google (2026-11-27/28).
// Google NO recorta la imagen ancha: la achica entera dentro de un cuadrado de ~180 px, así que
// la letra tiene que ser enorme y ocupar todo el ancho. Para Google hay además una versión
// cuadrada (formato "cuadrado") que va en el JSON-LD.
export const tamanoOg = { width: 1200, height: 630 };

// Textos de la imagen de la home (los usa también la versión cuadrada).
export const ogInicio = { titulo: "Traslados a Ezeiza y Aeroparque", linea: "Cotizá ahora · CABA y Gran Buenos Aires" };

export async function imagenOg({
  titulo,
  linea,
  formato = "ancho",
}: {
  titulo: string;
  linea?: string;
  formato?: "ancho" | "cuadrado";
}) {
  const [fuente, icono] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/Geist-ExtraBold.ttf")),
    readFile(join(process.cwd(), "src/app/icon.svg")),
  ]);
  // Recorta el ícono al auto (sin el cuadrado amarillo, que coincide con el fondo) para que se vea grande.
  const soloAuto = icono.toString().replace('viewBox="0 0 48 48"', 'viewBox="1.5 9 45 29"');
  const taxi = `data:image/svg+xml;base64,${Buffer.from(soloAuto).toString("base64")}`;

  const cuadrado = formato === "cuadrado";
  const m = cuadrado
    ? { alto: 1200, taxi: 520, titulo: titulo.length > 32 ? 104 : 124, linea: 50, barra: 120, marca: 60 }
    : { alto: 630, taxi: 250, titulo: titulo.length > 32 ? 82 : 100, linea: 42, barra: 64, marca: 32 };

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#FFC700",
          fontFamily: "Geist",
          color: "#111",
        }}
      >
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "0 50px",
          }}
        >
          <img
            src={taxi}
            width={m.taxi}
            height={Math.round((m.taxi * 29) / 45)}
            alt=""
            style={{ marginBottom: cuadrado ? 40 : 16 }}
          />
          <div
            style={{
              fontSize: m.titulo,
              lineHeight: 0.98,
              letterSpacing: "-0.05em",
              textAlign: "center",
              width: 1100,
              justifyContent: "center",
              display: "flex",
            }}
          >
            {titulo}
          </div>
          {linea && (
            <div
              style={{
                fontSize: m.linea,
                lineHeight: 1.15,
                marginTop: cuadrado ? 32 : 16,
                letterSpacing: "-0.03em",
                textAlign: "center",
                width: 1100,
                justifyContent: "center",
                display: "flex",
              }}
            >
              {linea}
            </div>
          )}
        </div>
        <div
          style={{
            height: cuadrado ? 16 : 10,
            display: "flex",
            background: `repeating-linear-gradient(90deg,#111 0 ${cuadrado ? 48 : 30}px,#FFC700 ${cuadrado ? 48 : 30}px ${cuadrado ? 96 : 60}px)`,
          }}
        />
        <div
          style={{
            height: m.barra,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#111",
            color: "#FFC700",
            fontSize: m.marca,
            letterSpacing: "-0.02em",
          }}
        >
          {sitio.nombre}
        </div>
      </div>
    ),
    { width: 1200, height: m.alto, fonts: [{ name: "Geist", data: fuente, weight: 800, style: "normal" }] },
  );
}

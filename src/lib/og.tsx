import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { sitio } from "@/config/sitio";

// Imagen al compartir (WhatsApp, redes) y miniatura en Google (2026-11-27).
// Google recorta un cuadrado del centro y lo achica a ~180 px: por eso el taxi y el título van
// centrados, grandes y en negro sobre amarillo. Lo importante tiene que entrar en el centro (630×630).
export const tamanoOg = { width: 1200, height: 630 };

export async function imagenOg({ titulo, linea }: { titulo: string; linea?: string }) {
  const [fuente, icono] = await Promise.all([
    readFile(join(process.cwd(), "src/assets/Geist-ExtraBold.ttf")),
    readFile(join(process.cwd(), "src/app/icon.svg")),
  ]);
  // Recorta el ícono al auto (sin el cuadrado amarillo, que coincide con el fondo) para que se vea grande.
  const soloAuto = icono.toString().replace('viewBox="0 0 48 48"', 'viewBox="1.5 9 45 29"');
  const taxi = `data:image/svg+xml;base64,${Buffer.from(soloAuto).toString("base64")}`;
  // Todo el texto en una columna de 600 px: entra en el recorte cuadrado de Google.
  const ancho = 600;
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
            padding: "0 60px",
          }}
        >
          <img src={taxi} width={248} height={160} alt="" style={{ marginBottom: 18 }} />
          <div
            style={{
              fontSize: titulo.length > 24 ? 64 : 78,
              lineHeight: 1,
              letterSpacing: "-0.045em",
              textAlign: "center",
              width: ancho,
              justifyContent: "center",
              display: "flex",
            }}
          >
            {titulo}
          </div>
          {linea && (
            <div
              style={{
                fontSize: 32,
                lineHeight: 1.15,
                marginTop: 18,
                letterSpacing: "-0.02em",
                textAlign: "center",
                width: ancho,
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
            height: 10,
            display: "flex",
            background: "repeating-linear-gradient(90deg,#111 0 30px,#FFC700 30px 60px)",
          }}
        />
        <div
          style={{
            height: 74,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "#111",
            color: "#FFC700",
            fontSize: 34,
            letterSpacing: "-0.02em",
          }}
        >
          {sitio.nombre}
        </div>
      </div>
    ),
    { ...tamanoOg, fonts: [{ name: "Geist", data: fuente, weight: 800, style: "normal" }] },
  );
}

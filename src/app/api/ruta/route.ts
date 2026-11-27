// Distancia y recorrido por calle entre dos puntos.
// Producción: OpenRouteService (definir ORS_API_KEY en Vercel, key gratuita en openrouteservice.org).
// URL: api.heigit.org/openrouteservice (api.openrouteservice.org se dio de baja el 2026-11-24).
// Sin key (desarrollo): usa el servidor demo de OSRM, que NO es apto para producción.

import { NextRequest } from "next/server";

// Sin duración: el tiempo de viaje no se muestra (varía mucho con el tránsito).
export type Recorrido = { km: number; coords: [number, number][] };

function parsePunto(v: string | null) {
  if (!v) return null;
  const [lat, lon] = v.split(",").map(Number);
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
  return { lat, lon };
}

// Reduce la cantidad de puntos para dibujar el mapa liviano.
function simplificar(coords: [number, number][], max = 120) {
  if (coords.length <= max) return coords;
  const paso = (coords.length - 1) / (max - 1);
  return Array.from({ length: max }, (_, i) => coords[Math.round(i * paso)]);
}

async function conORS(o: { lat: number; lon: number }, d: { lat: number; lon: number }, key: string) {
  const res = await fetch("https://api.heigit.org/openrouteservice/v2/directions/driving-car/geojson", {
    method: "POST",
    headers: { Authorization: key, "Content-Type": "application/json" },
    // radiuses -1: busca la calle más cercana sin límite (aeropuertos, barrios cerrados, plazas).
    body: JSON.stringify({ coordinates: [[o.lon, o.lat], [d.lon, d.lat]], radiuses: [-1, -1] }),
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`ors ${res.status} ${(await res.text()).slice(0, 120)}`);
  const data = await res.json();
  const f = data.features[0];
  return {
    km: f.properties.summary.distance / 1000,
    coords: f.geometry.coordinates as [number, number][],
  };
}

async function conOSRM(o: { lat: number; lon: number }, d: { lat: number; lon: number }) {
  const url = `https://router.project-osrm.org/route/v1/driving/${o.lon},${o.lat};${d.lon},${d.lat}?overview=simplified&geometries=geojson`;
  const res = await fetch(url, {
    headers: { "User-Agent": "saverio-traslados-cotizador/1.0" },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error("osrm " + res.status);
  const data = await res.json();
  const r = data.routes?.[0];
  if (!r) throw new Error("sin ruta");
  return { km: r.distance / 1000, coords: r.geometry.coordinates };
}

export async function GET(request: NextRequest) {
  const o = parsePunto(request.nextUrl.searchParams.get("o"));
  const d = parsePunto(request.nextUrl.searchParams.get("d"));
  if (!o || !d) return Response.json({ error: "Faltan origen o destino" }, { status: 400 });

  const errores: string[] = [];
  try {
    const key = process.env.ORS_API_KEY?.trim();
    let r: Recorrido;
    let proveedor = "osrm-demo";
    if (key) {
      try {
        r = await conORS(o, d, key);
        proveedor = "ors";
      } catch (e) {
        // Si ORS falla (key inválida, cupo agotado, caída), seguimos con el respaldo.
        console.error("ORS falló, uso OSRM:", e instanceof Error ? e.message : e);
        errores.push(e instanceof Error ? e.message : "ors error");
        proveedor = `osrm-demo (ors falló: ${e instanceof Error ? e.message : "error"})`;
        r = await conOSRM(o, d);
      }
    } else {
      r = await conOSRM(o, d);
    }
    const body: Recorrido = {
      km: Math.round(r.km * 10) / 10,
      coords: simplificar(r.coords),
    };
    return Response.json(body, {
      headers: {
        "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
        // Para verificar qué servicio respondió (ors en producción).
        // Solo ASCII imprimible: un salto de línea (ej. HTML de error de ORS) invalida el header y tira la respuesta.
        "X-Proveedor-Ruta": proveedor.replace(/[^\x20-\x7E]/g, " ").slice(0, 200),
      },
    });
  } catch (e) {
    errores.push(e instanceof Error ? e.message : "error");
    console.error("No se pudo calcular la ruta:", errores.join(" | "));
    return Response.json(
      { error: "No pudimos calcular el recorrido" },
      // Header para diagnosticar desde afuera qué proveedor falló y por qué (no incluye la key).
      { status: 502, headers: { "X-Error-Ruta": errores.join(" | ").replace(/[^\x20-\x7E]/g, "").slice(0, 300) } },
    );
  }
}

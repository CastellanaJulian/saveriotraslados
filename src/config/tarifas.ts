// Tarifas del cotizador. Valores en pesos argentinos.
// Confirmado por Julian (2026-11-15): $1.500 por km, Ezeiza ↔ CABA $80.000, Aeroparque ↔ CABA $30.000.
// Julian (2026-11-27): mínimo de $20.000 por viaje (no se suma: si el km da más, se cobra el km).

export type Punto = { lat: number; lon: number };

export const tarifas = {
  precioPorKm: 1500,
  // Pago en dólares (Julian, 2026-11-15): US$1 por km. Se muestra en la versión en inglés.
  precioPorKmUSD: 1,
  // Dólar de referencia para pasar las tarifas fijas a dólares (Julian: "si el dólar está 1500").
  // Si cambia mucho, actualizar acá y se recalculan solos los precios en dólares.
  dolar: 1500,
  // Mínimo por viaje: precio = máximo entre km × precioPorKm y el mínimo (Julian, 2026-11-27).
  // No se suma al km. No aplica a las tarifas fijas (Ezeiza, Aeroparque).
  minimo: 20000,
  // Regreso en vacío: Julian confirmó que NO se cobra (2026-11-15). Dejar en 1.
  // Desde `kmMediaDistancia` km, el precio por km se multiplica por `factorMediaDistancia`.
  kmMediaDistancia: 80,
  factorMediaDistancia: 1,
  // Recargo nocturno: Julian confirmó que NO se cobra (2026-11-15). Dejar en 0.
  recargoNocturno: 0,
  horaInicioNocturno: 22,
  horaFinNocturno: 6,
  // El precio final se redondea hacia arriba a este múltiplo.
  redondeo: 500,
};

// Zonas para tarifas fijas, como polígono [lon, lat].
// CABA: contorno simplificado (Gral. Paz, Riachuelo y costa del río). Los casos de borde se
// resuelven al confirmar por WhatsApp, porque el precio es siempre aproximado.
export const zonas = {
  caba: {
    nombre: "CABA",
    poligono: [
      [-58.458, -34.533],
      [-58.41, -34.552],
      [-58.38, -34.575],
      [-58.355, -34.595],
      [-58.335, -34.615],
      [-58.348, -34.64],
      [-58.38, -34.652],
      [-58.415, -34.665],
      [-58.445, -34.69],
      [-58.463, -34.705],
      [-58.5, -34.68],
      [-58.531, -34.65],
      [-58.53, -34.615],
      [-58.515, -34.582],
      [-58.5, -34.56],
      [-58.478, -34.545],
    ] as [number, number][],
  },
} as const;

export type ZonaId = keyof typeof zonas;

// Lugares con tarifa de referencia fija cuando el otro extremo del viaje está dentro de la zona.
export const tarifasFijas: {
  id: string;
  nombre: string;
  detalle: string;
  lugar: Punto;
  radioKm: number;
  zona: ZonaId;
  precio: number;
  aeropuerto: boolean;
}[] = [
  {
    id: "ezeiza",
    nombre: "Aeropuerto Ezeiza",
    detalle: "Tarifa desde CABA",
    lugar: { lat: -34.8222, lon: -58.5358 },
    radioKm: 4,
    zona: "caba",
    precio: 80000,
    aeropuerto: true,
  },
  {
    id: "aeroparque",
    nombre: "Aeroparque",
    detalle: "Tarifa desde CABA",
    lugar: { lat: -34.5592, lon: -58.4156 },
    radioKm: 2,
    zona: "caba",
    precio: 30000,
    aeropuerto: true,
  },
];

// Aeropuertos sin tarifa fija (se cobran por km). Sirven para pedir la hora del vuelo al reservar.
export const otrosAeropuertos: { nombre: string; lugar: Punto; radioKm: number }[] = [
  { nombre: "Aeropuerto San Fernando", lugar: { lat: -34.4532, lon: -58.5862 }, radioKm: 2 },
];

// Tarifa fija en dólares: el precio en pesos al dólar de referencia, redondeado hacia arriba a múltiplos de 5.
// Ej.: $80.000 → US$55; $30.000 → US$20.
export function usdDeTarifaFija(precio: number) {
  return Math.ceil(precio / tarifas.dolar / 5) * 5;
}

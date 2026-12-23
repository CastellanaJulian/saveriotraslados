// Páginas por destino (SEO). Cada una genera /traslados/[slug].
// km aproximados desde el centro de CABA (medidos con OpenRouteService el 2026-11-16).
// Sin tiempo de viaje (Julian, 2026-11-27): varía mucho con el tránsito y no se publica.

import type { Punto } from "./tarifas";

export type Ruta = {
  slug: string;
  destino: string; // nombre corto, ej. "Mar del Plata"
  destinoCompleto: string; // como se carga en el cotizador
  // Origen fijo (ej. traslado entre aeropuertos). Si no está, el pasajero carga desde dónde sale.
  origen?: { nombre: string; punto: Punto };
  traslado?: string; // título si "Traslado a {destino}" no suena bien (ej. "Traslado al Aeropuerto de San Fernando")
  // No mostrar km: el recorrido depende de dónde se busca al pasajero (ej. Aeroparque dentro de CABA).
  sinDistancia?: boolean;
  punto: Punto;
  km: number;
  tarifaFijaId?: string; // si tiene precio fijo (ver tarifas.ts)
  title: string; // <title> de la página
  description: string; // meta description
  intro: string[]; // párrafos propios de la página
  faqs: { pregunta: string; respuesta: string }[];
};

export const rutas: Ruta[] = [
  {
    slug: "aeropuerto-ezeiza",
    destino: "Ezeiza",
    destinoCompleto: "Aeropuerto Internacional Ezeiza",
    punto: { lat: -34.8222, lon: -58.5358 },
    km: 32,
    tarifaFijaId: "ezeiza",
    // "transfer": así lo buscan muchos en Google (Search Console, 2026-11-27).
    title: "Traslado y transfer a Ezeiza desde CABA",
    description:
      "Traslado y transfer a Ezeiza desde CABA y GBA en taxi con licencia. Cotizá ahora: auto 0 km para 4 pasajeros, peajes incluidos y espera sin cargo.",
    intro: [
      "Un transfer privado al aeropuerto: te buscamos en tu casa, el hotel o la oficina y te dejamos en la terminal que corresponda a tu vuelo. Desde CABA tiene una tarifa de referencia con el peaje incluido; desde el resto del Gran Buenos Aires se calcula por kilómetro, también con peajes incluidos. Te confirmamos el precio por WhatsApp.",
      "Para vuelos internacionales conviene salir con tres horas de margen. Si salís temprano a la mañana, reservá el día anterior y te confirmamos por WhatsApp con el auto y la patente.",
      "A la vuelta seguimos tu vuelo: si aterriza tarde, la espera no se cobra.",
    ],
    faqs: [
      {
        pregunta: "¿Cuánto sale un traslado o transfer a Ezeiza?",
        respuesta:
          "Desde $80.000 saliendo de CABA, con peaje incluido. Desde el Gran Buenos Aires se calcula por kilómetro, con peajes incluidos. Es por el auto, no por persona. El cotizador de esta página te muestra el valor aproximado y te lo confirmamos al reservar.",
      },
      {
        pregunta: "¿Qué pasa si mi vuelo se atrasa?",
        respuesta:
          "Seguimos el vuelo con el número que nos pasás al reservar. Si se atrasa, esperamos sin costo extra.",
      },
      {
        pregunta: "¿Es lo mismo que un remis a Ezeiza?",
        respuesta:
          "Funciona igual: reservás con anticipación, sabés el precio aproximado antes de viajar y te buscamos en la puerta. La diferencia es que viajás en un taxi con licencia de la Ciudad de Buenos Aires, con seguro para pasajeros y chofer profesional.",
      },
      {
        pregunta: "¿Cuántas valijas entran?",
        respuesta:
          "Con 4 pasajeros entran hasta 3 valijas grandes y 4 de mano. Si llevan más, avisanos al reservar y sumamos otro auto si hace falta.",
      },
    ],
  },
  {
    slug: "aeroparque",
    destino: "Aeroparque",
    destinoCompleto: "Aeroparque Jorge Newbery",
    punto: { lat: -34.5592, lon: -58.4156 },
    km: 7,
    sinDistancia: true,
    tarifaFijaId: "aeroparque",
    // "transfer": las búsquedas que más aparecen son "precio transfer aeroparque" (Search Console, 2026-11-27).
    title: "Traslado y transfer a Aeroparque",
    description:
      "Traslado y transfer a Aeroparque desde el centro, tu hotel o cualquier punto de CABA y GBA. Cotizá ahora el precio: peajes incluidos y factura C.",
    intro: [
      "Transfer privado a Aeroparque para vuelos de cabotaje y viajes de trabajo que salen temprano. Te buscamos en tu casa, en el hotel o en la oficina; cotizás antes de viajar y te confirmamos el precio por WhatsApp.",
      "Si viajás seguido por trabajo, pedí factura C (es la única que emitimos) y reservá los viajes de ida y vuelta juntos.",
    ],
    faqs: [
      {
        pregunta: "¿Cuánto sale un transfer a Aeroparque?",
        respuesta:
          "Desde $30.000 saliendo de cualquier punto de CABA (el centro, un hotel o tu casa), con peajes incluidos. Desde el Gran Buenos Aires se calcula por kilómetro. Es por el auto: viajan hasta 4 pasajeros por el mismo precio. Te lo confirmamos por WhatsApp al reservar.",
      },
      {
        pregunta: "¿Con cuánta anticipación tengo que reservar?",
        respuesta:
          "Con un día de anticipación te aseguramos el horario. Para el mismo día escribinos por WhatsApp y te confirmamos disponibilidad.",
      },
      {
        pregunta: "¿Hacen factura?",
        respuesta: "Hacemos solo factura C, no emitimos factura A. Pasanos los datos de facturación al reservar.",
      },
      {
        pregunta: "¿Es como pedir un remis a Aeroparque?",
        respuesta:
          "Sí, se reserva igual: con anticipación y con el precio aproximado antes de viajar. Viajás en un taxi con licencia de la Ciudad de Buenos Aires, con seguro para pasajeros y chofer profesional.",
      },
    ],
  },
  {
    slug: "ezeiza-aeroparque",
    destino: "Ezeiza ↔ Aeroparque",
    destinoCompleto: "Aeroparque Jorge Newbery",
    origen: { nombre: "Aeropuerto Internacional Ezeiza", punto: { lat: -34.8222, lon: -58.5358 } },
    traslado: "Traslado entre Ezeiza y Aeroparque",
    punto: { lat: -34.5592, lon: -58.4156 },
    km: 40,
    tarifaFijaId: "ezeiza",
    // "taxi", "cuánto sale" y "distancia": así lo buscan en Google (Search Console, 2026-12-22, posición 9–10).
    title: "Taxi y traslado de Ezeiza a Aeroparque",
    description:
      "¿Cuánto sale un taxi de Ezeiza a Aeroparque? Desde $80.000 con peajes incluidos, en los dos sentidos y para hasta 4 pasajeros. Son unos 40 km. Cotizá ahora.",
    intro: [
      "Para conexiones entre un vuelo internacional y uno de cabotaje, o al revés. Viajás en un taxi con licencia de la Ciudad de Buenos Aires: te esperamos con el horario de tu vuelo y vamos directo al otro aeropuerto, sin esperar a otros pasajeros ni horarios de salida.",
      "La distancia entre Ezeiza y Aeroparque es de unos 40 km, según el sentido. El taxi de Ezeiza a Aeroparque sale lo mismo que de Aeroparque a Ezeiza: desde $80.000 con peajes incluidos. Es por el auto, no por persona, así que viajan hasta 4 pasajeros con sus valijas por la misma tarifa.",
      "Si el primer vuelo se atrasa, seguimos el horario de llegada y la espera no se cobra.",
    ],
    faqs: [
      {
        pregunta: "¿Cuánto sale un taxi de Ezeiza a Aeroparque?",
        respuesta:
          "Desde $80.000 con peajes incluidos, en cualquier sentido y a cualquier hora: de Aeroparque a Ezeiza sale lo mismo. Es por el auto: viajan hasta 4 pasajeros por el mismo precio. Te lo confirmamos por WhatsApp al reservar.",
      },
      {
        pregunta: "¿Qué distancia hay entre Ezeiza y Aeroparque?",
        respuesta:
          "Unos 40 km, según el sentido y el recorrido. El precio no se calcula por kilómetro: es la misma tarifa de referencia entre los dos aeropuertos, con peajes incluidos.",
      },
      {
        pregunta: "¿Cuánto tiempo dejo entre un vuelo y el otro?",
        respuesta:
          "Sumá el tiempo de migraciones y equipaje en el aeropuerto de llegada, el viaje entre aeropuertos (depende mucho del tránsito) y el tiempo que pida tu aerolínea para el check-in en el otro aeropuerto. Si la conexión es justa, avisanos y salimos apenas tengas las valijas.",
      },
      {
        pregunta: "¿Qué pasa si el primer vuelo se atrasa?",
        respuesta: "Seguimos el vuelo con el número que nos pasás al reservar. Si se atrasa, esperamos sin costo extra.",
      },
      {
        pregunta: "¿Pueden pasar por un hotel en el medio?",
        respuesta:
          "Sí. Avisanos al reservar o cargá el hotel como destino en el cotizador; el precio cambia según el recorrido.",
      },
    ],
  },
  {
    slug: "aeropuerto-san-fernando",
    destino: "Aeropuerto San Fernando",
    destinoCompleto: "Aeropuerto Internacional de San Fernando",
    traslado: "Traslado al Aeropuerto de San Fernando",
    punto: { lat: -34.4532, lon: -58.5862 },
    km: 29,
    title: "Traslado al Aeropuerto de San Fernando",
    description:
      "Traslado al Aeropuerto de San Fernando para vuelos privados, ejecutivos y chárter, desde CABA y Gran Buenos Aires. Cotizá ahora y reservá por WhatsApp.",
    intro: [
      "El aeropuerto de San Fernando concentra la aviación ejecutiva y los vuelos privados de Buenos Aires. Te buscamos en tu casa, en el hotel o en la oficina y te dejamos en la terminal con el tiempo que pida tu vuelo.",
      "Desde el centro de CABA son unos 29 km por Panamericana y Avenida del Libertador. A la vuelta pasanos la hora estimada de llegada: si el vuelo se demora, la espera no se cobra.",
    ],
    faqs: [
      {
        pregunta: "¿Hacen traslados entre San Fernando y Ezeiza o Aeroparque?",
        respuesta:
          "Sí. Si tenés una conexión entre aeropuertos, cargá los dos en el cotizador y te mostramos el precio aproximado del tramo.",
      },
      {
        pregunta: "¿Qué datos del vuelo tengo que pasar?",
        respuesta:
          "La hora a la que sale o aterriza el vuelo y, si lo tenés, la matrícula o el número de vuelo. Lo cargás en el mismo formulario de reserva.",
      },
    ],
  },
  {
    slug: "pilar",
    destino: "Pilar",
    destinoCompleto: "Pilar, Buenos Aires",
    punto: { lat: -34.4587, lon: -58.9142 },
    km: 58,
    title: "Traslado a Pilar desde CABA y GBA",
    description:
      "Traslado a Pilar, parques industriales y barrios cerrados desde CABA y Gran Buenos Aires. Cotizá ahora: peajes incluidos y factura C.",
    intro: [
      "Por Panamericana, ramal Pilar: unos 58 km desde el centro de CABA. Viajamos a oficinas y parques industriales para reuniones o visitas a planta, y a barrios cerrados y countries.",
      "Si entrás a un barrio cerrado o a un parque industrial, pasanos al reservar el nombre y quién autoriza el ingreso, así no perdemos tiempo en la guardia.",
    ],
    faqs: [
      {
        pregunta: "¿Pueden entrar a barrios cerrados y parques industriales?",
        respuesta:
          "Sí. Avisanos el nombre del barrio o del parque y los datos de la persona que autoriza el ingreso. Lo dejamos cargado en la reserva.",
      },
      {
        pregunta: "¿Cuánto sale ir a Pilar?",
        respuesta:
          "Se calcula por kilómetro desde donde salís, con peajes incluidos. El cotizador de esta página te da el precio aproximado y te lo confirmamos por WhatsApp.",
      },
    ],
  },
  {
    slug: "tigre",
    destino: "Tigre",
    destinoCompleto: "Tigre, Buenos Aires",
    punto: { lat: -34.4255, lon: -58.5797 },
    km: 32,
    title: "Traslado a Tigre y Nordelta desde CABA",
    description:
      "Traslado a Tigre, Nordelta y la Estación Fluvial desde CABA y Gran Buenos Aires. Cotizá ahora: hasta 4 pasajeros con equipaje, peajes incluidos.",
    intro: [
      "Unos 32 km desde el centro de CABA. Te dejamos en la Estación Fluvial para tomar la lancha al Delta, en el Puerto de Frutos, en Nordelta o en cualquier barrio del partido de Tigre.",
      "Si vas a una isla del Delta con equipaje o provisiones, avisanos cuántos bultos llevan y coordinamos el horario con la salida de la lancha.",
    ],
    faqs: [
      {
        pregunta: "¿Me dejan en la Estación Fluvial para tomar la lancha?",
        respuesta:
          "Sí. Pasanos el horario de la lancha al reservar y calculamos la salida para que llegues con margen.",
      },
      {
        pregunta: "¿Llegan a Nordelta y a los barrios cerrados de la zona?",
        respuesta:
          "Sí. Indicá el barrio y quién autoriza el ingreso cuando completes la reserva.",
      },
    ],
  },
  {
    slug: "lujan",
    destino: "Luján",
    destinoCompleto: "Luján, Buenos Aires",
    punto: { lat: -34.5631, lon: -59.1208 },
    km: 78,
    title: "Traslado a Luján desde CABA y GBA",
    description:
      "Viaje a Luján y la Basílica desde CABA y Gran Buenos Aires, ida y vuelta en el día. Cotizá ahora: auto 0 km para 4 pasajeros, peajes incluidos.",
    intro: [
      "Por Acceso Oeste, unos 78 km desde el centro de CABA. Viajes a la Basílica, visitas familiares, trámites o trabajo en Luján y alrededores.",
      "Si querés ir y volver en el día, reservá los dos tramos juntos: te llevamos, te esperamos el tiempo que necesites y lo sumamos al precio.",
    ],
    faqs: [
      {
        pregunta: "¿Nos pueden esperar mientras visitamos la Basílica?",
        respuesta:
          "Sí. Avisanos al reservar cuánto tiempo estimás y te pasamos el precio de ida, espera y vuelta.",
      },
      {
        pregunta: "¿Hay peajes en el camino?",
        respuesta: "Sí, los de Acceso Oeste. Ya están incluidos en el precio del cotizador.",
      },
    ],
  },
  {
    slug: "mar-del-plata",
    destino: "Mar del Plata",
    destinoCompleto: "Mar del Plata, Buenos Aires",
    punto: { lat: -38.0055, lon: -57.5426 },
    km: 417,
    title: "Traslado de Buenos Aires a Mar del Plata",
    description:
      "Viaje de Buenos Aires a Mar del Plata puerta a puerta en auto 0 km para hasta 4 pasajeros. Cotizá ahora y reservá por WhatsApp.",
    intro: [
      "Puerta a puerta por Ruta 2, sin escalas en terminales ni horarios de micro. Son unos 417 km desde el centro de CABA, con parada si la necesitás.",
      "Sirve para viajes de trabajo, para llegar con todo el equipaje a la costa o para volver con la familia completa en un solo auto.",
    ],
    faqs: [
      {
        pregunta: "¿El precio incluye peajes?",
        respuesta:
          "Sí. El precio del cotizador ya incluye los peajes de Ruta 2.",
      },
      {
        pregunta: "¿Se puede contratar ida y vuelta?",
        respuesta:
          "Sí. Indicalo al reservar con las dos fechas y te pasamos un precio por el viaje completo.",
      },
    ],
  },
  {
    slug: "la-plata",
    destino: "La Plata",
    destinoCompleto: "La Plata, Buenos Aires",
    punto: { lat: -34.9214, lon: -57.9545 },
    km: 58,
    title: "Traslado a La Plata desde CABA y GBA",
    description:
      "Traslado a La Plata desde CABA y Gran Buenos Aires para reuniones, trámites y viajes de trabajo. Cotizá ahora y reservá por WhatsApp.",
    intro: [
      "Para reuniones, trámites en organismos provinciales o visitas a clientes. Te llevamos y, si hace falta, te esperamos para la vuelta.",
      "Desde el centro de CABA son unos 58 km por la Autopista Buenos Aires–La Plata. Te dejamos en la dirección exacta, ya sea un ministerio, tribunales, la universidad o un hospital.",
    ],
    faqs: [
      {
        pregunta: "¿Cuánto sale un traslado a La Plata?",
        respuesta:
          "Se calcula por kilómetro, con peajes incluidos. El cotizador de esta página te da el precio aproximado desde tu dirección y te lo confirmamos por WhatsApp al reservar.",
      },
      {
        pregunta: "¿Pueden esperarme mientras hago un trámite?",
        respuesta:
          "Sí. Avisanos al reservar cuánto tiempo estimás y lo sumamos al precio de ida y vuelta.",
      },
      {
        pregunta: "¿Me buscan en La Plata para volver a Buenos Aires?",
        respuesta:
          "Sí. Cargá la dirección de La Plata como punto de partida en el cotizador, o reservá la ida y la vuelta juntas.",
      },
      {
        pregunta: "¿Hacen factura para viajes de trabajo?",
        respuesta: "Hacemos solo factura C, no emitimos factura A. Pasanos los datos de facturación al reservar.",
      },
    ],
  },
  {
    slug: "rosario",
    destino: "Rosario",
    destinoCompleto: "Rosario, Santa Fe",
    punto: { lat: -32.9442, lon: -60.6505 },
    km: 298,
    title: "Traslado de Buenos Aires a Rosario",
    description:
      "Viaje de Buenos Aires a Rosario puerta a puerta para trabajo o familia. Auto 0 km para 4 pasajeros. Cotizá ahora el precio.",
    intro: [
      "Por autopista Buenos Aires–Rosario, puerta a puerta. Una opción cómoda para viajes de trabajo de ida y vuelta en el día.",
      "Son unos 300 km desde el centro de CABA. Te buscamos en tu casa, la oficina o el hotel y te dejamos en la dirección exacta en Rosario, sin pasar por terminales ni esperar horarios de micro.",
    ],
    faqs: [
      {
        pregunta: "¿Cuánto sale un viaje a Rosario?",
        respuesta:
          "Se calcula por kilómetro, con peajes incluidos. El precio es por el auto, no por persona: viajan hasta 4 pasajeros por la misma tarifa. El cotizador te da el valor aproximado y te lo confirmamos por WhatsApp.",
      },
      {
        pregunta: "¿Se puede ir y volver en el día?",
        respuesta:
          "Sí. Reservá ida y vuelta con el horario de regreso y te pasamos el precio del día completo.",
      },
      {
        pregunta: "¿Paramos en el camino?",
        respuesta: "Sí. Si necesitás una parada para comer o ir al baño, avisanos y paramos en una estación de servicio de la autopista.",
      },
      {
        pregunta: "¿Cuántas valijas entran?",
        respuesta:
          "Con 4 pasajeros entran hasta 3 valijas grandes y 4 de mano. Si llevan más, avisanos al reservar.",
      },
    ],
  },
];

export function tituloTraslado(r: Ruta) {
  return r.traslado ?? `Traslado a ${r.destino}`;
}

export function rutaPorSlug(slug: string) {
  return rutas.find((r) => r.slug === slug);
}

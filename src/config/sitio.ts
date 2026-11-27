// Datos del negocio. ⚠️ Los marcados con EJEMPLO hay que reemplazarlos por los reales antes de publicar.

export const sitio = {
  nombre: "Saverio Traslados",
  // URL pública (canonical, sitemap, datos estructurados). Orden:
  // 1) NEXT_PUBLIC_SITE_URL si se define a mano en Vercel.
  // 2) El dominio de producción del proyecto en Vercel (cambia solo al conectar saveriotraslados.com.ar).
  // 3) El dominio previsto.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "https://saveriotraslados.com.ar"),
  // Zona de servicio: todo Buenos Aires (CABA y Gran Buenos Aires), sin acotar a una zona.
  zona: "Buenos Aires",
  zonaCompleta: "CABA y Gran Buenos Aires",
  // Punto de referencia para ordenar resultados de búsqueda de direcciones (centro de CABA).
  base: { lat: -34.6037, lon: -58.3816 },
  // TEMPORAL (2026-11-15): WhatsApp de Julian para medir las consultas; él se las pasa a su papá.
  // El del negocio es 11 5107-7099 (+5491151077099). Volver a ese antes de crear el Perfil de Google.
  telefono: "11 5801-7970",
  telefonoLink: "+5491158017970",
  whatsapp: "5491158017970",
  // Equipo de choferes. Se muestran en el bloque "Nuestros choferes".
  // foto: archivo en /public (null = sin foto).
  choferes: [
    {
      nombre: "Javier Castellana",
      foto: "/javier-castellana.jpg" as string | null,
      // Confirmado por Julian (2026-11-15). No mencionar atención 24 h.
      anios: 25,
    },
  ],
  auto: {
    // No se nombra el modelo en el sitio (Julian, 2026-11-15): se dice "auto 0 km".
    modelo: "auto 0 km",
    color: "gris", // EJEMPLO
    patente: "AB 123 CD", // EJEMPLO
    pasajeros: 4,
    // Estimado prudente con 4 pasajeros (baúl de ~550 L). Confirmar cargando el auto.
    valijas: 3, // valijas grandes (despachadas)
    valijasMano: 4, // de mano / mochilas
    equipaje: "3 valijas grandes y 4 de mano",
    wifi: true, // WiFi a bordo sin cargo (Julian, 2026-11-15)
  },
  // Se acepta cualquier medio de pago; con tarjeta (en cuotas o no) puede haber interés.
  pagos: "Aceptamos todos los medios de pago: efectivo en pesos o dólares, transferencia, Mercado Pago y tarjetas.",
  pagosNota: "Con tarjeta puede haber interés.",
  // Versión en inglés (/en).
  payments: "We take cash in pesos or US dollars, bank transfer, Mercado Pago and cards.",
  paymentsNote: "Card payments may carry interest.",
  // Perfiles oficiales (Perfil de Empresa de Google, Instagram, Facebook). Se publican en los
  // datos estructurados (sameAs) para que Google relacione todo con el mismo negocio.
  redes: [] as string[],
  // Reseñas reales de Google. Vacío = la sección no se muestra. Nunca inventar reseñas.
  // Copiadas textuales del Perfil de Empresa (2026-11-27, todas 5 estrellas), con nombre e inicial
  // del apellido. Solo opiniones con texto, sin familiares. Julian aprobó mostrarlas.
  resenas: [
    {
      texto: "Viaje con Javier en varias oportunidades, el auto impecable, súper amable y puntual",
      autor: "Florencia G.",
      fecha: "noviembre 2026",
    },
    {
      texto: "Muy bien el viaje llegue a tiempo y muy amable el conductor",
      autor: "Marcela D.",
      fecha: "noviembre 2026",
    },
    { texto: "Muy buen trato el auto impecable", autor: "Guillermo C.", fecha: "noviembre 2026" },
    {
      texto: "Muy buena atención por parte del chofer fue un excelente servicio",
      autor: "Emiliano C.",
      fecha: "noviembre 2026",
    },
    { texto: "Muy buen servicio y atención. Super recomendable.", autor: "Antonio S.", fecha: "noviembre 2026" },
    { texto: "Excelente servicio, super recomendable.", autor: "Paula P.", fecha: "noviembre 2026" },
  ] as { texto: string; autor: string; fecha: string }[],
} as const;

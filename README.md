# Saverio Traslados

**🌐 En producción: [www.saveriotraslados.com.ar](https://www.saveriotraslados.com.ar)**

<!-- TODO: captura o GIF del cotizador (elegir origen → ver ruta y precio → reservar) -->
<!-- ![Cotizador](docs/cotizador.gif) -->

Web para un servicio de traslados de pasajeros (aeropuertos, viajes empresariales y de larga distancia) en Buenos Aires. El usuario **cotiza al instante**, ve la ruta en el mapa y **reserva por WhatsApp** con el mensaje ya armado.

## El problema

Antes, cada cotización se hacía a mano por WhatsApp: el cliente preguntaba, el chofer calculaba y respondía. Se perdía tiempo y se perdían clientes que querían saber el precio al momento. Además, el negocio no aparecía en Google para búsquedas como "traslado a Ezeiza".

## La solución

- **Cotizador en tiempo real**: autocompletado de direcciones y cálculo de distancia por ruta real. La tarifa combina:
  - precio por km con mínimo y recargo nocturno,
  - **tarifas fijas por zona** para aeropuertos (Ezeiza, Aeroparque), con detección de zona por polígonos (ray casting),
  - detección de ida o vuelta a un aeropuerto.
- **Reserva por WhatsApp**: el resultado arma el mensaje con origen, destino, fecha y precio.
- **SEO por destino**: una página por ruta frecuente con textos, km y preguntas frecuentes, más `sitemap`, `robots` y Open Graph dinámico.
- **Bilingüe** (español / inglés) para turistas.
- **Configurable sin tocar lógica**: tarifas, datos del negocio y rutas viven en `src/config/`.

## Decisiones técnicas

- **Mapas 100% open source (OpenStreetMap)**: Photon para autocompletar direcciones y OpenRouteService / OSRM para rutas. Sin costo de Google Maps.
- **API routes propias** (`/api/lugares`, `/api/ruta`) para no exponer keys en el cliente y poder cambiar de proveedor.
- Toda la lógica de precios en funciones puras (`src/lib/cotizar.ts`), separada de la UI.

## Stack

Next.js (App Router) · React · TypeScript · OpenStreetMap (Photon, OpenRouteService) · Vercel

## Construido con IA

Desarrollado con **Claude Code** usando `CLAUDE.md` / `AGENTS.md` como contexto del proyecto: reglas, decisiones y convenciones que el agente sigue en cada sesión.

## Correr en local

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. Variables de entorno en `.env.example`. En producción conviene definir `ORS_API_KEY`; sin key se usa el servidor demo de OSRM.

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Precio por km, mínimo, recargo nocturno, precios fijos (Ezeiza, Aeroparque) | `src/config/tarifas.ts` |
| Teléfono, WhatsApp, zona, auto, condiciones, reseñas | `src/config/sitio.ts` |
| Páginas por destino (SEO): textos, km, preguntas frecuentes | `src/config/rutas.ts` · `rutas-en.ts` |

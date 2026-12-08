import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { rutas, rutaPorSlug, tituloTraslado } from "@/config/rutas";
import { sitio } from "@/config/sitio";
import { Cotizador } from "@/components/Cotizador";
import { Chofer, Preguntas, Resenas, Tarifas, ViajesSeguros } from "@/components/Bloques";
import { aFrecuente, frecuentes, precioReferencia } from "@/lib/frecuentes";
import { formatoPrecio } from "@/lib/cotizar";
import { JsonLd, jsonLdFaq } from "@/lib/seo";
import { rutaEnDe } from "@/config/rutas-en";

// Solo existen las rutas cargadas en config/rutas.ts; cualquier otra da 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return rutas.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: PageProps<"/traslados/[slug]">): Promise<Metadata> {
  const r = rutaPorSlug((await params).slug);
  if (!r) return {};
  const en = rutaEnDe(r.slug);
  return {
    title: r.title,
    description: r.description,
    alternates: {
      canonical: `/traslados/${r.slug}`,
      // Si hay versión en inglés, se avisa a Google para que muestre cada una según el idioma.
      ...(en && {
        languages: { "es-AR": `/traslados/${r.slug}`, en: `/en/${en.slug}`, "x-default": `/traslados/${r.slug}` },
      }),
    },
    openGraph: { title: r.title, description: r.description, url: `/traslados/${r.slug}` },
  };
}

export default async function PaginaRuta({ params }: PageProps<"/traslados/[slug]">) {
  const r = rutaPorSlug((await params).slug);
  if (!r) notFound();

  const { precio } = precioReferencia(r);
  const url = `${sitio.url}/traslados/${r.slug}`;
  const versionEn = rutaEnDe(r.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TaxiService",
          name: tituloTraslado(r),
          url,
          provider: { "@id": `${sitio.url}/#negocio` },
          areaServed: r.destino,
          offers: {
            "@type": "Offer",
            priceCurrency: "ARS",
            price: precio,
            description: r.origen
              ? "Precio desde, entre aeropuertos, peajes incluidos, sujeto a confirmación"
              : "Precio desde, saliendo de CABA, peajes incluidos, sujeto a confirmación",
          },
        }}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: sitio.nombre, item: sitio.url },
            { "@type": "ListItem", position: 2, name: tituloTraslado(r), item: url },
          ],
        }}
      />
      <JsonLd data={jsonLdFaq(r.faqs)} />

      <div className="mx-auto grid max-w-5xl grid-cols-[minmax(0,1fr)] gap-10 px-4 pt-8 sm:px-6 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-16">
        <div>
          <div className="flex items-baseline justify-between gap-4 text-sm text-apagado">
            <nav aria-label="Ruta de navegación">
              <Link href="/" className="hover:underline">
                Inicio
              </Link>{" "}
              / {tituloTraslado(r)}
            </nav>
            {/* Enlace visible a la versión en inglés: ayuda a que Google descubra e indexe /en. */}
            {versionEn && (
              <Link
                href={`/en/${versionEn.slug}`}
                hrefLang="en"
                lang="en"
                className="shrink-0 underline underline-offset-4 hover:text-tinta"
              >
                English
              </Link>
            )}
          </div>
          <h1 className="mt-2 text-[2.2rem] font-extrabold leading-[1.02] tracking-[-0.04em] sm:text-[3.4rem]">
            {tituloTraslado(r)}
          </h1>
          <dl className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            <div>
              <dt className="text-sm text-apagado">Desde</dt>
              <dd className="whitespace-nowrap text-xl font-extrabold sm:text-2xl">{formatoPrecio(precio)}</dd>
            </div>
            {!r.sinDistancia && (
              <>
                <div>
                  <dt className="text-sm text-apagado">{r.origen ? "Distancia" : "Distancia desde CABA"}</dt>
                  <dd className="whitespace-nowrap text-xl font-extrabold sm:text-2xl">{r.km} km</dd>
                </div>
              </>
            )}
          </dl>
          {/* Precio de referencia: valor "desde", saliendo de CABA (Julian, 2026-11-27). */}
          <p className="mt-2 text-sm text-apagado">
            {r.origen
              ? "Precio aproximado entre aeropuertos, con peajes incluidos."
              : "Precio aproximado saliendo de CABA, con peajes incluidos. Para tu dirección exacta, usá el cotizador."}
          </p>
          <div className="mt-6 hidden max-w-md space-y-3 text-[17px] leading-relaxed text-apagado lg:block">
            {r.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div className="lg:row-span-2">
          <Cotizador
            origenInicial={
              r.origen ? { nombre: r.origen.nombre, detalle: "", lat: r.origen.punto.lat, lon: r.origen.punto.lon } : null
            }
            destinoInicial={aFrecuente(r).lugar}
          />
        </div>
      </div>

      <div className="mx-auto mt-16 max-w-5xl space-y-16 px-4 sm:px-6">
        <div className="max-w-2xl space-y-3 text-[17px] leading-relaxed text-apagado lg:hidden">
          {r.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <Chofer />
        <ViajesSeguros />
        <Resenas />
        <Preguntas faqs={r.faqs} />
        <Tarifas items={frecuentes.filter((f) => f.slug !== r.slug).slice(0, 3)} titulo="Otros traslados" verTodas />
      </div>
    </>
  );
}

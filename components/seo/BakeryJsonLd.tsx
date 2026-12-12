import { business } from "@/data/data";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import type { Cake } from "@/types";

type BakeryJsonLdProps = { cakes: Cake[] };

const BakeryJsonLd = ({ cakes }: BakeryJsonLdProps) => {
  const data = {
    "@context": "https://schema.org",
    "@type": "Bakery",
    "@id": `${SITE_URL}/#bakery`,
    name: business.name,
    alternateName: SITE_NAME,
    description:
      "Торты на заказ в станице Динской: на день рождения, детские, праздничные, бенто и десерты.",
    url: SITE_URL,
    image: [`${SITE_URL}/opengraph-image.jpg`],
    telephone: business.phoneNumber,
    priceRange: "₽₽",
    servesCuisine: "Торты и десерты",
    inLanguage: "ru",
    address: {
      "@type": "PostalAddress",
      streetAddress: business.address.street,
      addressLocality: business.address.city,
      addressRegion: business.address.region,
      postalCode: business.address.postalCode,
      addressCountry: "RU",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: business.geo.lat,
      longitude: business.geo.lng,
    },
    sameAs: [business.mapsUrl, business.telegram, business.vk],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Торты на заказ",
      itemListElement: cakes.map((cake) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Product",
          name: `Торт «${cake.title}»`,
          image: `${SITE_URL}${cake.image}`,
        },
      })),
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
};

export default BakeryJsonLd;

import type { Metadata } from "next";
import { company } from "@/app/company";

export const publicPages = ["/", "/asutp", "/services"] as const;

type PageDetails = {
  path: (typeof publicPages)[number];
  title: string;
  description: string;
  image?: { path: string; alt: string };
};

function getSiteOrigin(value?: string) {
  if (!value) return undefined;

  const url = new URL(value);
  if (!["http:", "https:"].includes(url.protocol) || url.href !== url.origin + "/") {
    throw new Error("SITE_URL must be an HTTP(S) origin without a path, query, credentials, or fragment.");
  }
  return url.origin;
}

export const siteOrigin = getSiteOrigin(process.env.SITE_URL);

export function pageMetadata({ path, title, description, image }: PageDetails): Metadata {
  return {
    title,
    description,
    ...(siteOrigin && { alternates: { canonical: new URL(path, siteOrigin) } }),
    openGraph: {
      type: "website",
      locale: "ru_RU",
      siteName: company.name,
      title: `${title} | ${company.name}`,
      description,
      ...(siteOrigin && {
        url: new URL(path, siteOrigin),
        ...(image && { images: [{ url: new URL(image.path, siteOrigin), alt: image.alt }] }),
      }),
    },
  };
}

export const businessData = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: company.name,
  telephone: company.phone,
  email: company.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: company.address,
    addressLocality: company.city,
    addressCountry: "RU",
  },
  ...(siteOrigin && {
    "@id": `${siteOrigin}/#company`,
    url: `${siteOrigin}/`,
    logo: `${siteOrigin}/emgroup-logo.svg`,
  }),
};

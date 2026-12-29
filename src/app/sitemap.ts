import type { MetadataRoute } from "next";
import { getAllPostSlugs } from "@/app/[lang]/(main)/blog/_lib/posts";
import { LOCALES, SITE_URL, languageAlternates } from "@/i18n/config";

function localized(path: string): MetadataRoute.Sitemap {
  return LOCALES.map((locale) => ({
    url: `${SITE_URL}/${locale}${path}`,
    alternates: { languages: languageAlternates(path) },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const slugs = await getAllPostSlugs();

  return [
    ...localized(""),
    ...localized("/resume"),
    ...localized("/blog"),
    ...slugs.flatMap((slug) => localized(`/blog/${slug}`)),
  ];
}

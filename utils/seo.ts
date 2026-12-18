export const SITE_URL = "https://strident.band";
export const SITE_NAME = "Strident";

export const DEFAULT_OG_IMAGE =
  "https://res.cloudinary.com/dqvimfd8b/image/upload/f_auto,q_auto,w_1200,h_630,c_fill,g_auto/v1571406645/strident/prod/home/IMG_7821.jpg";
export const DEFAULT_OG_IMAGE_ALT =
  "Strident — Israeli Thrash Metal band performing live";

export function buildCanonicalUrl(path: string): string {
  if (!path || path === "/") {
    return `${SITE_URL}/`;
  }
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export function buildBreadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

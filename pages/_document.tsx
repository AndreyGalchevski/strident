import Document, {
  type DocumentContext,
  Head,
  Html,
  Main,
  NextScript,
} from "next/document";
import type { JSX } from "react";
import { ServerStyleSheet } from "styled-components";
import { DEFAULT_OG_IMAGE, SITE_URL } from "../utils/seo";

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: "Strident",
      description:
        "Official website of Strident, an old-school Israeli thrash metal band formed in 2005.",
      inLanguage: "en",
      publisher: {
        "@id": `${SITE_URL}/#band`,
      },
    },
    {
      "@type": "MusicGroup",
      "@id": `${SITE_URL}/#band`,
      name: "Strident",
      description:
        "Old-school Israeli thrash metal band formed in 2005, blending Teutonic thrash bite with Bay Area speed metal energy.",
      foundingDate: "2005",
      foundingLocation: {
        "@type": "Place",
        name: "Israel",
      },
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo.png`,
        width: 1400,
        height: 917,
      },
      image: {
        "@type": "ImageObject",
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
      },
      url: `${SITE_URL}/`,
      genre: ["Thrash Metal", "Speed Metal"],
      sameAs: [
        "https://www.facebook.com/stridentthrash",
        "https://www.instagram.com/strident.thrash",
        "https://stridentthrash.bandcamp.com",
        "https://www.youtube.com/channel/UCMgz7_nUJ-bDnI9HhrHWx2A",
        "https://open.spotify.com/artist/1iLO8tqlkfiQMWf7JqaNE3",
      ],
      album: [
        {
          "@type": "MusicAlbum",
          name: "Budapest Never Sleeps",
          datePublished: "2024",
          albumProductionType: "https://schema.org/LiveAlbum",
          albumReleaseType: "https://schema.org/AlbumRelease",
          url: "https://open.spotify.com/album/3YNN7pCpybkk0yNPHS6jk4",
        },
        {
          "@type": "MusicAlbum",
          name: "Paranoia of the Tyrant",
          datePublished: "2023",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/AlbumRelease",
          url: "https://open.spotify.com/album/24it76wRmx6A2p3e3QxUBB",
        },
        {
          "@type": "MusicAlbum",
          name: "March Of Plague",
          datePublished: "2019",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/AlbumRelease",
          url: "https://open.spotify.com/album/4FwG4KugWjQTZRD1XMa8mF",
        },
        {
          "@type": "MusicAlbum",
          name: "On The Aim",
          datePublished: "2010",
          albumProductionType: "https://schema.org/StudioAlbum",
          albumReleaseType: "https://schema.org/AlbumRelease",
          url: "https://open.spotify.com/album/4RiZswPC9GGlXOHn188XjS",
        },
      ],
      member: [
        {
          "@type": "OrganizationRole",
          member: {
            "@type": "Person",
            name: "Michael Shliapochny",
            alternateName: "Metalych",
          },
          roleName: "Lead Vocals and Lead Guitar",
        },
        {
          "@type": "OrganizationRole",
          member: {
            "@type": "Person",
            name: "Yaniv Alkalay",
          },
          roleName: "Guitar",
        },
        {
          "@type": "OrganizationRole",
          member: {
            "@type": "Person",
            name: "Artem Apekishev",
          },
          roleName: "Bass Guitar",
        },
        {
          "@type": "OrganizationRole",
          member: {
            "@type": "Person",
            name: "Andrey Galchevski",
          },
          roleName: "Drums",
        },
      ],
    },
  ],
};

class MyDocument extends Document {
  static async getInitialProps(ctx: DocumentContext) {
    const sheet = new ServerStyleSheet();
    const originalRenderPage = ctx.renderPage;

    try {
      ctx.renderPage = () =>
        originalRenderPage({
          enhanceApp: (App) => (props) =>
            sheet.collectStyles(<App {...props} />),
        });

      const initialProps = await Document.getInitialProps(ctx);
      return {
        ...initialProps,
        styles: [initialProps.styles, sheet.getStyleElement()],
      };
    } finally {
      sheet.seal();
    }
  }

  render(): JSX.Element {
    return (
      <Html lang="en" data-scroll-behavior="smooth">
        <Head>
          <script
            type="application/ld+json"
            // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD structured data
            dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
          />
          <meta name="theme-color" content="#09090b" />
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

export default MyDocument;

import type { GetStaticPaths, GetStaticProps } from "next";
import Link from "next/link";
import { useState } from "react";
import styled from "styled-components";
import Button from "../../components/Button";
import Head from "../../components/Head";
import Header from "../../components/Header";
import lyrics, {
  getLyricBySlug,
  getLyricExcerpt,
  type Lyric,
} from "../../data/lyrics";
import { Card, CardAction, CardContent } from "../../styled/Card";
import Container from "../../styled/Container";
import { buildBreadcrumbJsonLd, SITE_URL } from "../../utils/seo";

const BreadcrumbNav = styled.nav`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 20px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const BreadcrumbLink = styled(Link)`
  color: ${({ theme }) => theme.colors.red};
  transition: color 0.18s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

const ReaderLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: start;

  @media (min-width: ${({ theme }) => theme.breakpoints.small}) {
    grid-template-columns: 300px 1fr;
  }
`;

const TracklistCard = styled(Card)`
  @media (min-width: ${({ theme }) => theme.breakpoints.small}) {
    position: sticky;
    top: 90px;
  }
`;

const TracklistHeader = styled.div`
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const TrackList = styled.nav`
  display: flex;
  flex-direction: column;
`;

const TrackLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 12px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid
    ${({ theme, $active }) => ($active ? theme.colors.red : "transparent")};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.redMuted : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.textMuted};
  transition: background-color 0.18s ease, color 0.18s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
  }
`;

const TrackNum = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.red};
`;

const TrackName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 16px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

const SheetHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background-color: #0d0d10;
`;

const SheetEyebrow = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  margin-bottom: 4px;
`;

const SheetTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.4rem, 3vw, 1.9rem);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const LyricText = styled.pre`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  line-height: 1.85;
  color: #e4e0d8;
  white-space: pre-wrap;
  word-break: break-word;
`;

const NavLinkBtn = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

interface Props {
  lyric: Lyric;
  trackIndex: number;
  prevTrack: { slug: string; name: string } | null;
  nextTrack: { slug: string; name: string } | null;
}

const LyricPage = ({ lyric, trackIndex, prevTrack, nextTrack }: Props) => {
  const [copied, setCopied] = useState(false);

  const excerpt = getLyricExcerpt(lyric.text, 75);
  const pageDescription = `Official lyrics for "${lyric.name}" by Strident (Israeli thrash metal): "${excerpt}"`;

  const songJsonLd = [
    buildBreadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Lyrics", path: "/lyrics" },
      { name: lyric.name, path: `/lyrics/${lyric.slug}` },
    ]),
    {
      "@context": "https://schema.org",
      "@type": "MusicComposition",
      name: lyric.name,
      url: `${SITE_URL}/lyrics/${lyric.slug}`,
      inLanguage: "en",
      composer: {
        "@type": "MusicGroup",
        "@id": `${SITE_URL}/#band`,
        name: "Strident",
      },
      lyrics: {
        "@type": "CreativeWork",
        text: lyric.text.trim(),
      },
    },
  ];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${lyric.name}\n\n${lyric.text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <Container>
      <Head
        path={`/lyrics/${lyric.slug}`}
        pageTitle={`${lyric.name} Lyrics | Strident — Israeli Thrash Metal`}
        pageDescription={pageDescription}
        ogType="music.song"
        jsonLd={songJsonLd}
      />

      <Header
        eyebrow="Official Strident Lyrics"
        title={lyric.name}
        subtitle={`Track ${String(trackIndex + 1).padStart(2, "0")} of ${String(
          lyrics.length,
        ).padStart(2, "0")} from Strident's official lyric sheet.`}
      />

      <BreadcrumbNav aria-label="Breadcrumb">
        <BreadcrumbLink href="/">Home</BreadcrumbLink>
        <span>/</span>
        <BreadcrumbLink href="/lyrics">Lyrics</BreadcrumbLink>
        <span>/</span>
        <span>{lyric.name}</span>
      </BreadcrumbNav>

      <ReaderLayout>
        <TracklistCard>
          <TracklistHeader>All Lyrics ({lyrics.length})</TracklistHeader>
          <TrackList aria-label="Strident song lyrics">
            {lyrics.map((item, idx) => (
              <TrackLink
                key={item.slug}
                href={`/lyrics/${item.slug}`}
                $active={item.slug === lyric.slug}
                aria-current={item.slug === lyric.slug ? "page" : undefined}
              >
                <TrackNum>{String(idx + 1).padStart(2, "0")}</TrackNum>
                <TrackName>{item.name}</TrackName>
              </TrackLink>
            ))}
          </TrackList>
        </TracklistCard>

        <Card>
          <SheetHeader>
            <div>
              <SheetEyebrow>
                Strident • Track {String(trackIndex + 1).padStart(2, "0")}
              </SheetEyebrow>
              <SheetTitle>{lyric.name} — Lyrics</SheetTitle>
            </div>
            <Button isPrimary={false} onClick={handleCopy}>
              {copied ? "Copied!" : "Copy Lyrics"}
            </Button>
          </SheetHeader>
          <CardContent>
            <LyricText>{lyric.text.trim()}</LyricText>
          </CardContent>
          <CardAction>
            {prevTrack ? (
              <NavLinkBtn href={`/lyrics/${prevTrack.slug}`}>
                ← {prevTrack.name}
              </NavLinkBtn>
            ) : (
              <NavLinkBtn href="/lyrics">← All Lyrics</NavLinkBtn>
            )}
            {nextTrack ? (
              <NavLinkBtn href={`/lyrics/${nextTrack.slug}`}>
                {nextTrack.name} →
              </NavLinkBtn>
            ) : (
              <NavLinkBtn href="/albums">Stream Albums →</NavLinkBtn>
            )}
          </CardAction>
        </Card>
      </ReaderLayout>
    </Container>
  );
};

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: lyrics.map((item) => ({ params: { slug: item.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps<Props> = async ({ params }) => {
  const slug = typeof params?.slug === "string" ? params.slug : "";
  const lyric = getLyricBySlug(slug);

  if (!lyric) {
    return { notFound: true };
  }

  const trackIndex = lyrics.findIndex((item) => item.slug === lyric.slug);
  const prev = trackIndex > 0 ? lyrics[trackIndex - 1] : null;
  const next = trackIndex < lyrics.length - 1 ? lyrics[trackIndex + 1] : null;

  return {
    props: {
      lyric,
      trackIndex,
      prevTrack: prev ? { slug: prev.slug, name: prev.name } : null,
      nextTrack: next ? { slug: next.slug, name: next.name } : null,
    },
  };
};

export default LyricPage;

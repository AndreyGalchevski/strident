import Link from "next/link";
import styled from "styled-components";

import Container from "../styled/Container";
import { Grid } from "../styled/Grid";
import { Card, CardAction, CardContent } from "../styled/Card";
import Header from "../components/Header";
import Head from "../components/Head";
import { ButtonLink, ButtonNextLink } from "../components/Button/Button";
import albums from "../data/albums";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

const AlbumCard = styled(Card)`
  &:hover {
    transform: translateY(-3px);
  }
`;

const AlbumHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  background-color: #0d0d10;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const AlbumTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const BadgeGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-shrink: 0;
`;

const TypePill = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 4px 8px;
  border-radius: 3px;
  white-space: nowrap;
`;

const YearBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.14em;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.red};
  padding: 4px 10px;
  border-radius: 3px;
  white-space: nowrap;
`;

const SpotifyEmbed = styled.iframe`
  width: 100%;
  height: 390px;
  border: 0;
  display: block;
  background-color: #070709;
`;

const AlbumDesc = styled.p`
  margin: 0;
  font-size: 14px;
  line-height: 1.55;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const LabelNote = styled.span`
  display: inline-block;
  margin-top: 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const ExternalTextLink = styled.a`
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

const LyricsShortcut = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

const StreamingBar = styled.div`
  margin-top: 36px;
  padding: 24px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 6px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  text-align: center;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    text-align: left;
  }
`;

const StreamingText = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.textMuted};
  font-size: 15px;

  strong {
    display: block;
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 20px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({ theme }) => theme.colors.white};
    margin-bottom: 4px;
  }
`;

const StreamingActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const albumsJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Albums", path: "/albums" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Strident Discography",
    url: `${SITE_URL}/albums`,
    itemListElement: albums.map((album, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "MusicAlbum",
        name: album.name,
        datePublished: String(album.year),
        description: album.description,
        albumProductionType:
          album.releaseType === "Live Album"
            ? "https://schema.org/LiveAlbum"
            : "https://schema.org/StudioAlbum",
        albumReleaseType: "https://schema.org/AlbumRelease",
        byArtist: {
          "@type": "MusicGroup",
          "@id": `${SITE_URL}/#band`,
          name: "Strident",
        },
        url: album.spotifyUrl,
        ...(album.bandcampUrl ? { sameAs: [album.bandcampUrl] } : {}),
      },
    })),
  },
];

const Albums = () => (
  <Container>
    <Head
      path="/albums"
      pageTitle="Albums & Discography | Strident — Israeli Thrash Metal"
      pageDescription="Stream Strident's full thrash metal discography: Budapest Never Sleeps (2024), Paranoia of the Tyrant (2023), March Of Plague (2019), and On The Aim (2010)."
      jsonLd={albumsJsonLd}
    />
    <Header
      eyebrow="Discography"
      title="Albums"
      subtitle="Stream Strident's full studio and live catalog from 2010 to 2024."
    />

    <Grid $columns={2}>
      {albums.map((album) => (
        <AlbumCard key={album.name}>
          <AlbumHeader>
            <AlbumTitle>{album.name}</AlbumTitle>
            <BadgeGroup>
              <TypePill>{album.releaseType}</TypePill>
              <YearBadge>{album.year}</YearBadge>
            </BadgeGroup>
          </AlbumHeader>
          <SpotifyEmbed
            title={`Stream ${album.name} by Strident on Spotify`}
            src={album.url}
            allow="encrypted-media"
            loading="lazy"
          />
          <CardContent style={{ padding: "16px 20px" }}>
            <AlbumDesc>{album.description}</AlbumDesc>
            {album.label && <LabelNote>Label: {album.label}</LabelNote>}
          </CardContent>
          <CardAction>
            <ExternalTextLink
              href={album.spotifyUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Spotify ↗
            </ExternalTextLink>
            {album.bandcampUrl ? (
              <ExternalTextLink
                href={album.bandcampUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Bandcamp ↗
              </ExternalTextLink>
            ) : (
              <LyricsShortcut href="/lyrics">Read Lyrics →</LyricsShortcut>
            )}
          </CardAction>
        </AlbumCard>
      ))}
    </Grid>

    <StreamingBar>
      <StreamingText>
        <strong>Support Independent Thrash</strong>
        Stream on Spotify, grab physical CDs on Bandcamp, or dive into the
        official lyric sheets.
      </StreamingText>
      <StreamingActions>
        <ButtonLink
          href="https://open.spotify.com/artist/1iLO8tqlkfiQMWf7JqaNE3"
          target="_blank"
          rel="noopener noreferrer"
          $isPrimary
        >
          Open Spotify
        </ButtonLink>
        <ButtonLink
          href="https://stridentthrash.bandcamp.com"
          target="_blank"
          rel="noopener noreferrer"
          $isPrimary={false}
        >
          Visit Bandcamp
        </ButtonLink>
        <ButtonNextLink href="/lyrics" $isPrimary={false}>
          Read Lyrics
        </ButtonNextLink>
      </StreamingActions>
    </StreamingBar>
  </Container>
);

export default Albums;

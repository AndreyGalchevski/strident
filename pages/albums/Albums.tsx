import styled from "styled-components";

import Container from "../../styled/Container";
import { Grid } from "../../styled/Grid";
import { Card } from "../../styled/Card";
import Header from "../../components/Header";
import Head from "../../components/Head";
import { ButtonLink } from "../../components/Button/Button";
import albums from "../../data/albums";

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

const Albums = () => (
  <Container>
    <Head
      path="/albums"
      pageTitle="Strident - Official Streaming"
      pageDescription="Official Strident music streaming"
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
            <YearBadge>{album.year}</YearBadge>
          </AlbumHeader>
          <SpotifyEmbed
            title={album.name}
            src={album.url}
            allow="encrypted-media"
            loading="lazy"
          />
        </AlbumCard>
      ))}
    </Grid>

    <StreamingBar>
      <StreamingText>
        <strong>Support Independent Thrash</strong>
        Stream on Spotify or grab digital downloads and physical CDs on Bandcamp.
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
      </StreamingActions>
    </StreamingBar>
  </Container>
);

export default Albums;

import { useMemo, useState } from "react";
import styled from "styled-components";
import Head from "../components/Head";
import Header from "../components/Header";
import YouTubeFacade from "../components/YouTubeFacade";
import videos, { type Video } from "../data/videos";
import { Card } from "../styled/Card";
import Container from "../styled/Container";
import { FilterBar, FilterPill, Grid } from "../styled/Grid";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

type VideoCategory = "All" | "Official & Lyric" | "Live" | "Documentary";

function getVideoCategory(name: string): Exclude<VideoCategory, "All"> {
  const lower = name.toLowerCase();
  if (lower.includes("documentary")) return "Documentary";
  if (lower.includes("live")) return "Live";
  return "Official & Lyric";
}

const FeaturedSection = styled.div`
  margin-bottom: 28px;
`;

const VideoCard = styled(Card)`
  &:hover {
    transform: translateY(-3px);
  }
`;

const VideoMeta = styled.div`
  padding: 14px 18px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const VideoTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const VideoTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  background-color: ${({ theme }) => theme.colors.redMuted};
  border: 1px solid ${({ theme }) => theme.colors.borderAccent};
  padding: 3px 8px;
  border-radius: 3px;
  white-space: nowrap;
`;

const categories: VideoCategory[] = [
  "All",
  "Official & Lyric",
  "Live",
  "Documentary",
];

const videosJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Videos", path: "/videos" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Strident Official Music Videos",
    url: `${SITE_URL}/videos`,
    itemListElement: videos.map((video, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "VideoObject",
        name: video.name,
        description: video.description,
        thumbnailUrl: [video.thumbnailUrl],
        embedUrl: video.url,
        contentUrl: video.watchUrl,
        publisher: {
          "@type": "MusicGroup",
          "@id": `${SITE_URL}/#band`,
          name: "Strident",
        },
      },
    })),
  },
];

const VideoItem = ({
  video,
  featured = false,
}: {
  video: Video;
  featured?: boolean;
}) => (
  <VideoCard>
    <YouTubeFacade
      youtubeId={video.youtubeId}
      title={video.name}
      priority={featured}
    />
    <VideoMeta>
      <VideoTitle>{video.name}</VideoTitle>
      <VideoTag>
        {featured ? "Featured" : getVideoCategory(video.name)}
      </VideoTag>
    </VideoMeta>
  </VideoCard>
);

const Videos = () => {
  const [selectedCategory, setSelectedCategory] =
    useState<VideoCategory>("All");

  const filtered = useMemo(() => {
    if (selectedCategory === "All") return videos;
    return videos.filter(
      (video) => getVideoCategory(video.name) === selectedCategory,
    );
  }, [selectedCategory]);

  const showFeatured = selectedCategory === "All" && filtered.length > 0;
  const gridVideos = showFeatured ? filtered.slice(1) : filtered;

  return (
    <Container>
      <Head
        path="/videos"
        pageTitle="Official Music Videos & Live Footage | Strident — Thrash Metal"
        pageDescription="Watch official music videos, lyric videos, live concert footage, and the European tour documentary from Israeli thrash metal band Strident."
        jsonLd={videosJsonLd}
      />
      <Header
        eyebrow="Visual Assault"
        title="Videos"
        subtitle="Official music videos, lyric videos, live footage, and tour documentary."
      />

      <FilterBar role="tablist" aria-label="Filter videos by type">
        {categories.map((cat) => (
          <FilterPill
            key={cat}
            type="button"
            $active={selectedCategory === cat}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </FilterPill>
        ))}
      </FilterBar>

      {showFeatured && (
        <FeaturedSection>
          <VideoItem video={filtered[0]} featured />
        </FeaturedSection>
      )}

      <Grid $columns={2}>
        {gridVideos.map((video) => (
          <VideoItem key={video.youtubeId} video={video} />
        ))}
      </Grid>
    </Container>
  );
};

export default Videos;

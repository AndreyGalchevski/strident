import Image from "next/image";
import { useMemo, useState } from "react";
import styled from "styled-components";
import { Temporal } from "temporal-polyfill";
import Head from "../components/Head";
import Header from "../components/Header";
import DirectionsIcon from "../components/icons/Directions";
import EventIcon from "../components/icons/Event";
import gigs from "../data/gigs";
import { Card, CardAction, CardContent } from "../styled/Card";
import Container from "../styled/Container";
import { FilterBar, FilterPill, Grid } from "../styled/Grid";
import { blurredCloudinary, optimizeCloudinary } from "../utils/cloudinary";
import { formatDate, formatTime } from "../utils/general";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

const EARLIER_CUTOFF_YEAR = 2020;
const EARLIER_FILTER = `${EARLIER_CUTOFF_YEAR} & Earlier` as const;

type GigFilter = "All" | typeof EARLIER_FILTER | `${number}`;

function getGigUtcYear(iso: string): number {
  return Temporal.Instant.from(iso).toZonedDateTimeISO("UTC").year;
}

const gigYears: `${number}`[] = Array.from(
  new Set(
    gigs
      .map((gig) => getGigUtcYear(gig.date))
      .filter((year) => year > EARLIER_CUTOFF_YEAR),
  ),
)
  .sort((a, b) => b - a)
  .map((year): `${number}` => `${year}`);

const hasEarlierGigs = gigs.some(
  (gig) => getGigUtcYear(gig.date) <= EARLIER_CUTOFF_YEAR,
);

const filters: GigFilter[] = [
  "All",
  ...gigYears,
  ...(hasEarlierGigs ? ([EARLIER_FILTER] as const) : []),
];

const GigCard = styled(Card)`
  &:hover {
    transform: translateY(-3px);
  }
`;

const PosterFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 4 / 3;
  background-color: #070709;
  overflow: hidden;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const BlurredPosterBg = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(20px) brightness(0.28);
  transform: scale(1.12);
  pointer-events: none;
`;

const PosterImageWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
`;

const DateRibbon = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 10px;
`;

const DateBadge = styled.time`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const CityTag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 2px 8px;
  border-radius: 3px;
`;

const ShowTitle = styled.h2`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  line-height: 1.25;
  color: ${({ theme }) => theme.colors.white};
`;

const VenueLine = styled.p`
  margin: 0 0 4px;
  font-size: 15px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.text};
`;

const AddressLine = styled.p`
  margin: 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ActionLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  padding: 7px 12px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.bg};
  transition: border-color 0.2s ease, background-color 0.2s ease, color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.red};
    background-color: ${({ theme }) => theme.colors.redMuted};
  }
`;

const CountNote = styled.p`
  margin: -12px 0 24px;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const gigsJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Gigs", path: "/gigs" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Strident Live Gigs & Tour Archive",
    url: `${SITE_URL}/gigs`,
    itemListElement: gigs.map((gig, index) => {
      const isOnline = gig.city.toLowerCase() === "web";
      return {
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "MusicEvent",
          name: gig.name,
          startDate: gig.date,
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: isOnline
            ? "https://schema.org/OnlineEventAttendanceMode"
            : "https://schema.org/OfflineEventAttendanceMode",
          image: optimizeCloudinary(gig.image, { width: 800 }),
          url: gig.fbEvent || `${SITE_URL}/gigs`,
          performer: {
            "@type": "MusicGroup",
            "@id": `${SITE_URL}/#band`,
            name: "Strident",
          },
          location: isOnline
            ? {
                "@type": "VirtualLocation",
                url: gig.fbEvent || `${SITE_URL}/gigs`,
              }
            : {
                "@type": "Place",
                name: gig.venue,
                address: {
                  "@type": "PostalAddress",
                  streetAddress: gig.address,
                  addressLocality: gig.city,
                },
              },
        },
      };
    }),
  },
];

const Gigs = () => {
  const [selectedFilter, setSelectedFilter] = useState<GigFilter>("All");

  const filteredGigs = useMemo(() => {
    if (selectedFilter === "All") return gigs;
    return gigs.filter((gig) => {
      const year = getGigUtcYear(gig.date);
      if (selectedFilter === EARLIER_FILTER) return year <= EARLIER_CUTOFF_YEAR;
      return String(year) === selectedFilter;
    });
  }, [selectedFilter]);

  return (
    <Container>
      <Head
        path="/gigs"
        pageTitle="Live Gigs & Tour Dates | Strident — Israeli Thrash Metal"
        pageDescription="Browse Strident's live shows, tour dates, club gigs, and metal festival appearances across Tel Aviv, Jerusalem, Haifa, and Europe."
        jsonLd={gigsJsonLd}
      />
      <Header
        eyebrow="Live Assault"
        title="Gigs"
        subtitle="Tour dates, club raids, and festival appearances across Israel and Europe."
      />

      <FilterBar role="tablist" aria-label="Filter gigs by year">
        {filters.map((filter) => (
          <FilterPill
            key={filter}
            type="button"
            role="tab"
            aria-selected={selectedFilter === filter}
            $active={selectedFilter === filter}
            onClick={() => setSelectedFilter(filter)}
          >
            {filter}
          </FilterPill>
        ))}
      </FilterBar>

      <CountNote>
        Showing {filteredGigs.length}{" "}
        {filteredGigs.length === 1 ? "show" : "shows"}
      </CountNote>

      <Grid $minWidth="320px">
        {filteredGigs.map((gig, index) => {
          const gigInstant = Temporal.Instant.from(gig.date);
          const isOnline = gig.city.toLowerCase() === "web";

          return (
            <GigCard key={`${gig.name}-${gig.date}`}>
              <PosterFrame>
                <BlurredPosterBg
                  src={blurredCloudinary(gig.image)}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                />
                <PosterImageWrapper>
                  <Image
                    src={optimizeCloudinary(gig.image, { width: 760 })}
                    alt={`${gig.name} — Strident live at ${gig.venue}, ${gig.city}`}
                    fill
                    loading={index < 3 ? "eager" : undefined}
                    sizes="(max-width: 768px) 95vw, 380px"
                    style={{ objectFit: "contain" }}
                  />
                </PosterImageWrapper>
              </PosterFrame>

              <CardContent>
                <DateRibbon>
                  <DateBadge dateTime={gig.date}>
                    {formatDate(gigInstant)} • {formatTime(gigInstant)}
                  </DateBadge>
                  <CityTag>{gig.city}</CityTag>
                </DateRibbon>
                <ShowTitle>{gig.name}</ShowTitle>
                <VenueLine>{gig.venue}</VenueLine>
                <AddressLine>
                  {gig.address}, {gig.city}
                </AddressLine>
              </CardContent>

              {(gig.fbEvent || !isOnline) && (
                <CardAction>
                  {gig.fbEvent ? (
                    <ActionLink
                      href={gig.fbEvent}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <EventIcon width={16} height={16} color="#d91616" />
                      <span>Event</span>
                    </ActionLink>
                  ) : (
                    <span />
                  )}
                  {!isOnline && (
                    <ActionLink
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                        `${gig.venue} ${gig.city}`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <DirectionsIcon width={16} height={16} color="#a19d96" />
                      <span>Directions</span>
                    </ActionLink>
                  )}
                </CardAction>
              )}
            </GigCard>
          );
        })}
      </Grid>
    </Container>
  );
};

export default Gigs;

import Image from "next/image";
import Link from "next/link";
import styled from "styled-components";
import { Temporal } from "temporal-polyfill";
import { ButtonNextLink } from "../components/Button/Button";
import Head from "../components/Head";
import ImageGallery from "../components/ImageGallery";
import YouTubeFacade from "../components/YouTubeFacade";
import gigs from "../data/gigs";
import homeImages from "../data/homeImages";
import videos from "../data/videos";
import { Card, CardAction, CardContent } from "../styled/Card";
import Container from "../styled/Container";
import { Grid, SectionHeader, SectionTitle } from "../styled/Grid";
import ResponsiveText from "../styled/ResponsiveText";

const HERO_IMAGE_URL =
  "https://res.cloudinary.com/dqvimfd8b/image/upload/f_auto,q_auto,w_1600,c_limit/v1571406645/strident/prod/home/IMG_7821.jpg";

const HeroSection = styled.section`
  position: relative;
  min-height: 460px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 72px 20px 64px;
  overflow: hidden;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background-color: #070709;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    min-height: 540px;
    padding: 96px 28px 88px;
  }
`;

const HeroBg = styled.div`
  position: absolute;
  inset: 0;

  img {
    filter: grayscale(35%) contrast(1.12) brightness(0.4);
    transform: scale(1.03);
  }
`;

const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background:
    radial-gradient(
      circle at 50% 40%,
      rgba(217, 22, 22, 0.22) 0%,
      transparent 55%
    ),
    linear-gradient(
      180deg,
      rgba(9, 9, 11, 0.72) 0%,
      rgba(9, 9, 11, 0.55) 45%,
      rgba(9, 9, 11, 0.96) 100%
    );
`;

const HeroContent = styled.div`
  position: relative;
  z-index: 1;
  max-width: 820px;
  margin: 0 auto;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const HeroEyebrow = styled.span`
  display: inline-block;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  background-color: rgba(9, 9, 11, 0.72);
  border: 1px solid ${({ theme }) => theme.colors.borderAccent};
  padding: 6px 14px;
  border-radius: 3px;
  margin-bottom: 18px;
`;

const HeroLogo = styled.img`
  width: min(320px, 78vw);
  height: auto;
  margin-bottom: 16px;
  filter: drop-shadow(0 8px 24px rgba(0, 0, 0, 0.85));
`;

const HeroTagline = styled.h1`
  margin: 0 0 16px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.6rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.15;
`;

const HeroLead = styled.p`
  margin: 0 0 28px;
  max-width: 640px;
  font-size: 17px;
  line-height: 1.65;
  color: #d6d2cb;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 19px;
  }
`;

const HeroActions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`;

const SectionBlock = styled.section`
  margin-top: 48px;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    margin-top: 64px;
  }
`;

const ViewAllLink = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

const SpotifyFrame = styled.iframe`
  width: 100%;
  height: 360px;
  border: 0;
  display: block;
`;

const CardLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const GigList = styled.div`
  display: flex;
  flex-direction: column;
`;

const GigRow = styled.div`
  display: grid;
  grid-template-columns: 74px 1fr;
  gap: 16px;
  align-items: center;
  padding: 14px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};

  &:first-child {
    padding-top: 0;
  }

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }
`;

const DateBox = styled.time`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8px 6px;
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-top: 2px solid ${({ theme }) => theme.colors.red};
  border-radius: 4px;
  text-align: center;
`;

const DateMonth = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const DateDay = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  font-weight: 700;
  line-height: 1.1;
  color: ${({ theme }) => theme.colors.white};
`;

const DateYear = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardHeading = styled.h3`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 17px;
  font-weight: 600;
  letter-spacing: 0.05em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  margin: 0 0 3px;
`;

const GigMeta = styled.div`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const InfluenceChips = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 18px;
`;

const Chip = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 4px 10px;
  border-radius: 3px;
`;

const latestGigs = gigs.slice(0, 3);
const featuredVideo = videos[0];

function getDateParts(iso: string) {
  const zdt = Temporal.Instant.from(iso).toZonedDateTimeISO(
    Temporal.Now.timeZoneId(),
  );
  return {
    month: zdt.toPlainDate().toLocaleString("en-US", { month: "short" }),
    day: String(zdt.day).padStart(2, "0"),
    year: String(zdt.year),
  };
}

const Home = () => (
  <>
    <Head
      path="/"
      pageTitle="Strident | Official Website — Israeli Thrash Metal Band"
      pageDescription="Official website of Strident, an Israeli thrash metal band formed in 2005. Stream albums, read song lyrics, watch videos, see live gigs, and shop merch."
      preloadImage={HERO_IMAGE_URL}
    />

    <HeroSection>
      <HeroBg>
        <Image
          src={HERO_IMAGE_URL}
          alt=""
          aria-hidden="true"
          fill
          loading="eager"
          fetchPriority="high"
          sizes="100vw"
          style={{ objectFit: "cover", objectPosition: "center 25%" }}
        />
      </HeroBg>
      <HeroOverlay />
      <HeroContent>
        <HeroEyebrow>Est. 2005 • Israel</HeroEyebrow>
        <HeroLogo
          src="/logo.png"
          alt="Strident Logo"
          width={1400}
          height={917}
        />
        <HeroTagline>Strident — Israeli Thrash Metal</HeroTagline>
        <HeroLead>
          Old-school riffs and relentless thrash. Armed with raw 80s speed metal
          energy, Strident has been tearing up stages across Israel and Europe
          since 2005.
        </HeroLead>
        <HeroActions>
          <ButtonNextLink href="/albums" $isPrimary>
            Listen Now
          </ButtonNextLink>
          <ButtonNextLink href="/gigs" $isPrimary={false}>
            Live Shows
          </ButtonNextLink>
          <ButtonNextLink href="/merch" $isPrimary={false}>
            Official Merch
          </ButtonNextLink>
        </HeroActions>
      </HeroContent>
    </HeroSection>

    <Container>
      <SectionBlock>
        <SectionHeader>
          <SectionTitle>Watch &amp; Stream</SectionTitle>
          <ViewAllLink href="/videos">All Videos →</ViewAllLink>
        </SectionHeader>

        <Grid $columns={2}>
          <Card>
            <YouTubeFacade
              youtubeId={featuredVideo.youtubeId}
              title={featuredVideo.name}
            />
            <CardContent style={{ padding: "18px 22px" }}>
              <CardLabel>Featured Video</CardLabel>
              <CardHeading style={{ marginTop: 6, marginBottom: 4 }}>
                {featuredVideo.name}
              </CardHeading>
              <GigMeta>{featuredVideo.description}</GigMeta>
            </CardContent>
            <CardAction>
              <CardLabel>YouTube</CardLabel>
              <ViewAllLink href="/videos">More Videos →</ViewAllLink>
            </CardAction>
          </Card>

          <Card>
            <SpotifyFrame
              title="Strident Spotify page"
              src="https://open.spotify.com/embed/artist/1iLO8tqlkfiQMWf7JqaNE3"
              allow="encrypted-media"
              loading="lazy"
            />
            <CardAction>
              <CardLabel>Discography</CardLabel>
              <ViewAllLink href="/albums">All Albums →</ViewAllLink>
            </CardAction>
          </Card>
        </Grid>
      </SectionBlock>

      <SectionBlock>
        <SectionHeader>
          <SectionTitle>Shows &amp; History</SectionTitle>
          <ViewAllLink href="/gigs">Full Tour Archive →</ViewAllLink>
        </SectionHeader>

        <Grid $columns={2}>
          <Card>
            <CardContent>
              <GigList>
                {latestGigs.map((gig) => {
                  const parts = getDateParts(gig.date);
                  return (
                    <GigRow key={`${gig.name}-${gig.date}`}>
                      <DateBox dateTime={gig.date}>
                        <DateMonth>{parts.month}</DateMonth>
                        <DateDay>{parts.day}</DateDay>
                        <DateYear>{parts.year}</DateYear>
                      </DateBox>
                      <div>
                        <CardHeading>{gig.name}</CardHeading>
                        <GigMeta>
                          {gig.venue} • {gig.city}
                        </GigMeta>
                      </div>
                    </GigRow>
                  );
                })}
              </GigList>
            </CardContent>
            <CardAction>
              <CardLabel>Latest Dates</CardLabel>
              <ViewAllLink href="/gigs">More Gigs →</ViewAllLink>
            </CardAction>
          </Card>

          <Card>
            <CardContent>
              <CardLabel>About the Band</CardLabel>
              <CardHeading
                style={{ fontSize: 22, marginTop: 8, marginBottom: 14 }}
              >
                Israeli Thrash Metal Machine
              </CardHeading>
              <ResponsiveText>
                Since its inception in 2005, Strident has delivered three
                full-length studio albums and relentless live shows — sharing
                stages with Overkill, Nervosa, Necronomicon, and more.
              </ResponsiveText>
              <ResponsiveText>
                From the 2010 debut <em>On the Aim</em> to{" "}
                <em>March of Plague</em> and <em>Paranoia of the Tyrant</em>,
                Strident blends Teutonic bite with Bay Area speed.
              </ResponsiveText>
              <InfluenceChips>
                {[
                  "Sodom",
                  "Destruction",
                  "Slayer",
                  "Megadeth",
                  "Exodus",
                  "Motörhead",
                ].map((band) => (
                  <Chip key={band}>{band}</Chip>
                ))}
              </InfluenceChips>
            </CardContent>
            <CardAction>
              <ViewAllLink href="/members">Meet the Lineup</ViewAllLink>
              <ViewAllLink href="/about">Read Full Story →</ViewAllLink>
            </CardAction>
          </Card>
        </Grid>
      </SectionBlock>

      <SectionBlock>
        <SectionHeader>
          <SectionTitle>On Stage</SectionTitle>
          <CardLabel>{homeImages.length} Live Photos</CardLabel>
        </SectionHeader>
        <ImageGallery images={homeImages} />
      </SectionBlock>
    </Container>
  </>
);

export default Home;

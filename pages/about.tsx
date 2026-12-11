import styled from "styled-components";

import Header from "../components/Header";
import Container from "../styled/Container";
import ResponsiveText from "../styled/ResponsiveText";
import { Card, CardContent } from "../styled/Card";
import { ButtonLink, ButtonNextLink } from "../components/Button/Button";
import Head from "../components/Head";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

const DossierWrapper = styled.div`
  max-width: 960px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const PressBanner = styled(Card)`
  background: linear-gradient(
    135deg,
    rgba(217, 22, 22, 0.16) 0%,
    ${({ theme }) => theme.colors.surface} 60%
  );
  border-color: ${({ theme }) => theme.colors.borderAccent};
`;

const PressInner = styled(CardContent)`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    align-items: center;
  }
`;

const PressTitle = styled.h2`
  margin: 0 0 6px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const PressSub = styled.p`
  margin: 0;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const ChapterList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
`;

const Chapter = styled.div`
  padding-left: 18px;
  border-left: 2px solid ${({ theme }) => theme.colors.border};
  position: relative;

  &::before {
    content: "";
    position: absolute;
    left: -6px;
    top: 4px;
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background-color: ${({ theme }) => theme.colors.red};
  }
`;

const ChapterYear = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  margin-bottom: 6px;
`;

const ChapterTitle = styled.h3`
  margin: 0 0 10px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 20px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const InfluencesRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const Tag = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.bg};
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 5px 12px;
  border-radius: 3px;
`;

const ActionFooter = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  justify-content: center;
`;

const aboutJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Strident — Band Biography & Press Kit",
    url: `${SITE_URL}/about`,
    description:
      "Biography, history, musical influences, and official electronic press kit (EPK) of Israeli thrash metal band Strident.",
    mainEntity: {
      "@id": `${SITE_URL}/#band`,
    },
  },
];

const About = () => (
  <Container>
    <Head
      path="/about"
      pageTitle="About & Press Kit | Strident — Israeli Thrash Metal"
      pageDescription="Biography of Israeli thrash metal band Strident (est. 2005), from On the Aim and March of Plague to Paranoia of the Tyrant, plus the official press kit."
      jsonLd={aboutJsonLd}
    />
    <Header
      eyebrow="Band Dossier"
      title="About"
      subtitle="Old-school Israeli Thrash Metal — forging raw 80s aggression since 2005."
    />

    <DossierWrapper>
      <PressBanner>
        <PressInner>
          <div>
            <PressTitle>Official Electronic Press Kit</PressTitle>
            <PressSub>
              High-res biography, discography, stage details, and booking
              information in PDF format.
            </PressSub>
          </div>
          <ButtonLink
            href="/Strident%20Press%20Kit%202023.pdf"
            download="Strident Press Kit 2023.pdf"
            $isPrimary
          >
            Download Press Kit
          </ButtonLink>
        </PressInner>
      </PressBanner>

      <Card>
        <CardContent style={{ padding: "28px 28px" }}>
          <ChapterList>
            <Chapter>
              <ChapterYear>Roots &amp; Sound</ChapterYear>
              <ChapterTitle>Old-School Thrash Machine</ChapterTitle>
              <ResponsiveText>
                An Israeli Thrash Metal machine, Strident is heavily armed with
                old school riffs and the 80s vibe, having been influenced by the
                German Thrash scene (Sodom, Destruction and Tankard), as well as
                the American scene (Slayer, Megadeth and Exodus) while also
                having its roots deep in the high-energy rock-and-roll of
                Motörhead.
              </ResponsiveText>
            </Chapter>

            <Chapter>
              <ChapterYear>2005 – 2019</ChapterYear>
              <ChapterTitle>
                On the Aim &amp; March of Plague
              </ChapterTitle>
              <ResponsiveText>
                Since its inception in 2005, Strident has had three full-length
                studio albums and a huge number of live performances. The
                band&rsquo;s debut LP entitled &ldquo;On the Aim&rdquo; came out
                in 2010 after which the band went on a semi-hiatus for almost a
                decade due to numerous lineup changes, but nevertheless Strident
                remained an active band playing big shows: opening for Overkill
                and Nervosa, to name a few. The second record, &ldquo;March of
                Plague&rdquo;, was released in 2019 through the Italian label
                &ldquo;Punishment 18 Records&rdquo;. It has a solid modern sound
                and it has been selling all over the world.
              </ResponsiveText>
            </Chapter>

            <Chapter>
              <ChapterYear>2020 – Present</ChapterYear>
              <ChapterTitle>Paranoia of the Tyrant</ChapterTitle>
              <ResponsiveText>
                In 2020, the line-up changed again, this time the original
                guitarist Michael Shliapochny became also the frontman while
                Yaniv Alkalay, Andrey Galchevski, and Artem Apekishev took over
                lead guitar, drums and bass respectively. With this line-up, the
                band went on 3 European tours (with Necronomicon, Archaic and
                Jet Jaguar) and released the third album, &ldquo;Paranoia of the
                Tyrant&rdquo;, which has received great praise both in live
                shows and in media spheres.
              </ResponsiveText>
              <ResponsiveText>
                Strident has its own crushing energy, authentic style and tight
                live performance, exactly what people are looking for in this
                style of music.
              </ResponsiveText>
            </Chapter>
          </ChapterList>

          <InfluencesRow aria-label="Musical influences">
            {[
              "Sodom",
              "Destruction",
              "Tankard",
              "Slayer",
              "Megadeth",
              "Exodus",
              "Motörhead",
            ].map((influence) => (
              <Tag key={influence}>{influence}</Tag>
            ))}
          </InfluencesRow>
        </CardContent>
      </Card>

      <ActionFooter>
        <ButtonNextLink href="/albums" $isPrimary>
          Stream Discography
        </ButtonNextLink>
        <ButtonNextLink href="/members" $isPrimary={false}>
          Meet the Members
        </ButtonNextLink>
        <ButtonNextLink href="/gigs" $isPrimary={false}>
          View Tour Archive
        </ButtonNextLink>
      </ActionFooter>
    </DossierWrapper>
  </Container>
);

export default About;

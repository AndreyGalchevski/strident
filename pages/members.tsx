import Image from "next/image";
import styled from "styled-components";
import Head from "../components/Head";
import Header from "../components/Header";
import members from "../data/members";
import { Card } from "../styled/Card";
import Container from "../styled/Container";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

const MembersGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;

  @media (min-width: 540px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.tablet}) {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
`;

const MemberCard = styled(Card)`
  &:hover {
    transform: translateY(-4px);
  }
`;

const PortraitFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 2 / 3;
  background-color: #070709;
  overflow: hidden;

  img {
    transition: transform 0.35s ease, filter 0.35s ease;
    filter: contrast(1.06);
  }

  ${MemberCard}:hover & img {
    transform: scale(1.04);
  }
`;

const PortraitOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: linear-gradient(
    180deg,
    transparent 48%,
    rgba(9, 9, 11, 0.85) 85%,
    rgba(18, 18, 22, 1) 100%
  );
  pointer-events: none;
`;

const MemberInfo = styled.div`
  padding: 18px 20px 22px;
  border-top: 2px solid ${({ theme }) => theme.colors.red};
  background-color: ${({ theme }) => theme.colors.surface};
`;

const MemberName = styled.h2`
  margin: 0 0 2px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const MemberFullName = styled.p`
  margin: 0 0 8px;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const MemberRole = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const membersJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Members", path: "/members" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Strident Band Members",
    url: `${SITE_URL}/members`,
    itemListElement: members.map((member, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Person",
        name: member.fullName,
        ...(member.name !== member.fullName.split(" ")[0]
          ? { alternateName: member.name }
          : {}),
        jobTitle: member.instrument,
        image: member.image,
        memberOf: {
          "@type": "MusicGroup",
          "@id": `${SITE_URL}/#band`,
          name: "Strident",
        },
      },
    })),
  },
];

const Members = () => (
  <Container>
    <Head
      path="/members"
      pageTitle="Band Members & Lineup | Strident — Israeli Thrash Metal"
      pageDescription="Meet the current four-piece lineup of Israeli thrash metal band Strident: Michael Shliapochny (Metalych), Yaniv Alkalay, Artem Apekishev, and Andrey Galchevski."
      jsonLd={membersJsonLd}
    />
    <Header
      eyebrow="Current Lineup"
      title="Members"
      subtitle="The four-piece thrash metal lineup behind Strident."
    />
    <MembersGrid>
      {members.map((member) => (
        <MemberCard key={member.fullName}>
          <PortraitFrame>
            <Image
              src={member.image}
              alt={`${member.fullName} (${member.name}) — ${member.instrument} in Strident`}
              fill
              loading="eager"
              sizes="(max-width: 540px) 92vw, (max-width: 1024px) 46vw, 270px"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
            <PortraitOverlay />
          </PortraitFrame>
          <MemberInfo>
            <MemberName>{member.name}</MemberName>
            <MemberFullName>{member.fullName}</MemberFullName>
            <MemberRole>{member.instrument}</MemberRole>
          </MemberInfo>
        </MemberCard>
      ))}
    </MembersGrid>
  </Container>
);

export default Members;

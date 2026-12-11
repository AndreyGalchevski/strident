import Image from "next/image";
import styled from "styled-components";

import Container from "../../styled/Container";
import { Card } from "../../styled/Card";
import Header from "../../components/Header";
import Head from "../../components/Head";
import members from "../../data/members";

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
  margin: 0 0 6px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const MemberRole = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const Members = () => (
  <Container>
    <Head
      path="/members"
      pageTitle="Strident - Band Members"
      pageDescription="Strident band members"
    />
    <Header
      eyebrow="Current Lineup"
      title="Members"
      subtitle="The four-piece thrash metal lineup behind Strident."
    />
    <MembersGrid>
      {members.map((member) => (
        <MemberCard key={member.name}>
          <PortraitFrame>
            <Image
              src={member.image}
              alt={`${member.name} - ${member.instrument}`}
              fill
              sizes="(max-width: 540px) 92vw, (max-width: 1024px) 46vw, 270px"
              style={{ objectFit: "cover", objectPosition: "center top" }}
            />
            <PortraitOverlay />
          </PortraitFrame>
          <MemberInfo>
            <MemberName>{member.name}</MemberName>
            <MemberRole>{member.instrument}</MemberRole>
          </MemberInfo>
        </MemberCard>
      ))}
    </MembersGrid>
  </Container>
);

export default Members;

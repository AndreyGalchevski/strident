import Link from "next/link";
import styled from "styled-components";
import { Temporal } from "temporal-polyfill";
import BandcampIcon from "../components/icons/Bandcamp";
import FacebookIcon from "../components/icons/Facebook";
import InstagramIcon from "../components/icons/Instagram";
import SpotifyIcon from "../components/icons/Spotify";
import YoutubeIcon from "../components/icons/Youtube";

const FooterWrapper = styled.footer`
  background-color: #070709;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  position: relative;

  &::before {
    content: "";
    position: absolute;
    top: -1px;
    left: 50%;
    transform: translateX(-50%);
    width: min(260px, 60%);
    height: 2px;
    background: linear-gradient(
      90deg,
      transparent 0%,
      ${({ theme }) => theme.colors.red} 50%,
      transparent 100%
    );
  }
`;

const FooterInner = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 24px 28px;
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const TopRow = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 24px;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    align-items: center;
  }
`;

const BrandBlock = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    align-items: flex-start;
  }
`;

const BrandLogo = styled.img`
  width: 112px;
  height: auto;
  object-fit: contain;
`;

const Tagline = styled.p`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const QuickLinks = styled.nav`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 22px;
`;

const QuickLink = styled(Link)`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.red};
  }
`;

const SocialGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
`;

const SocialMediaLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border-radius: 4px;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  transition: border-color 0.2s ease, background-color 0.2s ease, transform 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.red};
    background-color: ${({ theme }) => theme.colors.redMuted};
    transform: translateY(-2px);
  }
`;

const BottomRow = styled.div`
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textMuted};

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
  }
`;

const PressLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  border-bottom: 1px solid ${({ theme }) => theme.colors.red};
  padding-bottom: 2px;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.red};
  }
`;

const Footer = () => (
  <FooterWrapper>
    <FooterInner>
      <TopRow>
        <BrandBlock>
          <BrandLogo src="/logo.png" alt="Strident" width={1400} height={917} />
          <Tagline>Israeli Thrash Metal • Est. 2005</Tagline>
        </BrandBlock>

        <QuickLinks aria-label="Footer navigation">
          <QuickLink href="/albums">Albums</QuickLink>
          <QuickLink href="/videos">Videos</QuickLink>
          <QuickLink href="/gigs">Gigs</QuickLink>
          <QuickLink href="/merch">Merch</QuickLink>
          <QuickLink href="/members">Members</QuickLink>
          <QuickLink href="/lyrics">Lyrics</QuickLink>
          <QuickLink href="/about">About</QuickLink>
        </QuickLinks>

        <SocialGroup>
          <SocialMediaLink
            href="https://www.facebook.com/stridentthrash"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Strident on Facebook"
          >
            <FacebookIcon width={18} height={18} />
          </SocialMediaLink>
          <SocialMediaLink
            href="https://www.instagram.com/strident.thrash"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Strident on Instagram"
          >
            <InstagramIcon width={18} height={18} />
          </SocialMediaLink>
          <SocialMediaLink
            href="https://stridentthrash.bandcamp.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Strident on Bandcamp"
          >
            <BandcampIcon width={18} height={18} />
          </SocialMediaLink>
          <SocialMediaLink
            href="https://www.youtube.com/channel/UCMgz7_nUJ-bDnI9HhrHWx2A"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Watch Strident on YouTube"
          >
            <YoutubeIcon width={18} height={18} />
          </SocialMediaLink>
          <SocialMediaLink
            href="https://open.spotify.com/artist/1iLO8tqlkfiQMWf7JqaNE3"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Listen to Strident on Spotify"
          >
            <SpotifyIcon width={18} height={18} />
          </SocialMediaLink>
        </SocialGroup>
      </TopRow>

      <BottomRow>
        <span>
          © {Temporal.Now.plainDateISO().year} Strident. All rights reserved.
        </span>
        <PressLink href="/Strident%20Press%20Kit%202023.pdf" download>
          Download Press Kit (PDF)
        </PressLink>
      </BottomRow>
    </FooterInner>
  </FooterWrapper>
);

export default Footer;

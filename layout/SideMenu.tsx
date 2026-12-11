import React, { FunctionComponent } from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import styled, { keyframes } from "styled-components";

import FacebookIcon from "../components/icons/Facebook";
import InstagramIcon from "../components/icons/Instagram";
import BandcampIcon from "../components/icons/Bandcamp";
import YoutubeIcon from "../components/icons/Youtube";
import SpotifyIcon from "../components/icons/Spotify";

const fadeIn = keyframes`
  from {
    opacity: 0;
    transform: translateY(-8px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;

const Overlay = styled.div`
  position: fixed;
  top: 64px;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 98;
  background-color: rgba(9, 9, 11, 0.98);
  backdrop-filter: blur(12px);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 24px 24px 32px;
  overflow-y: auto;
  animation: ${fadeIn} 0.2s ease-out;
`;

const NavList = styled.nav`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const MobileLink = styled(Link)<{ $active: boolean }>`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 13px 16px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  border-radius: 4px;
  border-left: 3px solid
    ${({ theme, $active }) => ($active ? theme.colors.red : "transparent")};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.redMuted : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.textMuted};
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
  }
`;

const SocialRow = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  padding-top: 20px;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
`;

const SocialBtn = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.red};
    background-color: ${({ theme }) => theme.colors.redMuted};
  }
`;

const navItems = [
  { path: "/", text: "Home" },
  { path: "/members", text: "Members" },
  { path: "/videos", text: "Videos" },
  { path: "/albums", text: "Albums" },
  { path: "/gigs", text: "Gigs" },
  { path: "/merch", text: "Merch" },
  { path: "/lyrics", text: "Lyrics" },
  { path: "/about", text: "About" },
];

interface Props {
  onClose: () => void;
}

const SideMenu: FunctionComponent<Props> = ({ onClose }) => {
  const router = useRouter();

  return (
    <Overlay>
      <NavList>
        {navItems.map((item) => (
          <MobileLink
            key={item.path}
            href={item.path}
            onClick={onClose}
            $active={
              item.path === "/"
                ? router.pathname === "/"
                : router.pathname === item.path ||
                  router.pathname.startsWith(`${item.path}/`)
            }
          >
            <span>{item.text}</span>
          </MobileLink>
        ))}
      </NavList>

      <SocialRow>
        <SocialBtn
          href="https://www.facebook.com/stridentthrash"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Strident on Facebook"
        >
          <FacebookIcon width={18} height={18} />
        </SocialBtn>
        <SocialBtn
          href="https://www.instagram.com/strident.thrash"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Strident on Instagram"
        >
          <InstagramIcon width={18} height={18} />
        </SocialBtn>
        <SocialBtn
          href="https://stridentthrash.bandcamp.com"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Follow Strident on Bandcamp"
        >
          <BandcampIcon width={18} height={18} />
        </SocialBtn>
        <SocialBtn
          href="https://www.youtube.com/channel/UCMgz7_nUJ-bDnI9HhrHWx2A"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Watch Strident on YouTube"
        >
          <YoutubeIcon width={18} height={18} />
        </SocialBtn>
        <SocialBtn
          href="https://open.spotify.com/artist/1iLO8tqlkfiQMWf7JqaNE3"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Listen to Strident on Spotify"
        >
          <SpotifyIcon width={18} height={18} />
        </SocialBtn>
      </SocialRow>
    </Overlay>
  );
};

export default SideMenu;

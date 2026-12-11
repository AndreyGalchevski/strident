import React, { FunctionComponent, useEffect, useState } from "react";
import { useRouter } from "next/router";
import styled from "styled-components";

import MobileMenu from "./MobileMenu";
import DesktopMenu from "./DesktopMenu";
import SideMenu from "./SideMenu";
import VisibleOnlyOnDesktop from "../styled/VisibleOnlyOnDesktop";
import HiddenOnDesktop from "../styled/HiddenOnDesktop";

const Nav = styled.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background-color: rgba(9, 9, 11, 0.9);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-top: 2px solid ${({ theme }) => theme.colors.red};
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

const Navbar: FunctionComponent = () => {
  const [isSideMenuOpen, setIsSideMenuOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleRouteChange = () => setIsSideMenuOpen(false);
    router.events.on("routeChangeComplete", handleRouteChange);
    return () => {
      router.events.off("routeChangeComplete", handleRouteChange);
    };
  }, [router.events]);

  useEffect(() => {
    if (!isSideMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsSideMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isSideMenuOpen]);

  return (
    <>
      <Nav>
        <HiddenOnDesktop>
          <MobileMenu
            isSideMenuOpen={isSideMenuOpen}
            onHamburgerClick={(): void => setIsSideMenuOpen(!isSideMenuOpen)}
          />
        </HiddenOnDesktop>
        <VisibleOnlyOnDesktop>
          <DesktopMenu />
        </VisibleOnlyOnDesktop>
      </Nav>
      {isSideMenuOpen && (
        <SideMenu onClose={(): void => setIsSideMenuOpen(false)} />
      )}
    </>
  );
};

export default Navbar;

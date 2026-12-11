import React, { FunctionComponent } from "react";
import styled from "styled-components";

import Hamburger from "../components/Hamburger";
import Logo from "./Logo";

const Wrapper = styled.div`
  display: grid;
  grid-template-columns: 44px 1fr 44px;
  align-items: center;
  height: 62px;
  padding: 0 16px;
`;

const LogoWrapper = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
`;

interface Props {
  onHamburgerClick: () => void;
  isSideMenuOpen: boolean;
}

const MobileMenu: FunctionComponent<Props> = ({
  onHamburgerClick,
  isSideMenuOpen,
}) => (
  <Wrapper>
    <Hamburger onClick={onHamburgerClick} isOpen={isSideMenuOpen} />
    <LogoWrapper>
      <Logo />
    </LogoWrapper>
    <div />
  </Wrapper>
);

export default MobileMenu;

import React, { FunctionComponent } from "react";
import styled from "styled-components";

import Logo from "./Logo";
import MenuItem from "./MenuItem";

const Wrapper = styled.nav`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 24px;
  height: 70px;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 24px;
`;

const LeftLinks = styled.div`
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 28px;
`;

const LogoContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 0 12px;
`;

const RightLinks = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 28px;
`;

const DesktopMenu: FunctionComponent = () => (
  <Wrapper aria-label="Main navigation">
    <LeftLinks>
      <MenuItem path="/" text="Home" />
      <MenuItem path="/members" text="Members" />
      <MenuItem path="/videos" text="Videos" />
      <MenuItem path="/albums" text="Albums" />
    </LeftLinks>
    <LogoContainer>
      <Logo />
    </LogoContainer>
    <RightLinks>
      <MenuItem path="/gigs" text="Gigs" />
      <MenuItem path="/merch" text="Merch" />
      <MenuItem path="/lyrics" text="Lyrics" />
      <MenuItem path="/about" text="About" />
    </RightLinks>
  </Wrapper>
);

export default DesktopMenu;

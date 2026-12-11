import type { FunctionComponent } from "react";
import styled from "styled-components";

const HeaderBlock = styled.div`
  text-align: center;
  padding: 44px 16px 28px;
  margin-bottom: 24px;
  position: relative;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: 56px 16px 36px;
    margin-bottom: 32px;
  }
`;

const Eyebrow = styled.p`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.24em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const TitleRow = styled.h1`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2rem, 5vw, 3.4rem);
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.05;
`;

const Emblem = styled.img`
  height: 26px;
  width: auto;
  opacity: 0.85;
  filter: invert(0.92) drop-shadow(0 0 8px rgba(217, 22, 22, 0.45));

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    height: 34px;
  }
`;

const Subtitle = styled.p`
  margin: 12px auto 0;
  max-width: 600px;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textMuted};
  line-height: 1.5;
`;

const Divider = styled.div`
  margin: 22px auto 0;
  width: 84px;
  height: 2px;
  background: linear-gradient(
    90deg,
    transparent 0%,
    ${({ theme }) => theme.colors.red} 50%,
    transparent 100%
  );
`;

export interface Props {
  title: string;
  eyebrow?: string;
  subtitle?: string;
}

const Header: FunctionComponent<Props> = ({ title, eyebrow, subtitle }) => (
  <HeaderBlock>
    {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
    <TitleRow>
      <Emblem
        src="https://res.cloudinary.com/dqvimfd8b/image/upload/f_auto,q_auto,h_72/v1570908405/strident/static/20191012_210223__01.png"
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
      />
      <span>{title}</span>
      <Emblem
        src="https://res.cloudinary.com/dqvimfd8b/image/upload/f_auto,q_auto,h_72/v1570903384/strident/static/20191012_210223.png"
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
      />
    </TitleRow>
    {subtitle && <Subtitle>{subtitle}</Subtitle>}
    <Divider />
  </HeaderBlock>
);

export default Header;

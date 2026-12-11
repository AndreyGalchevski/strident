import Link from "next/link";
import styled from "styled-components";

const LogoLink = styled(Link)`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: scale(1.04);
    filter: drop-shadow(0 0 8px rgba(217, 22, 22, 0.55));
  }
`;

const LogoImage = styled.img`
  height: 46px;
  width: auto;
  object-fit: contain;
  display: block;
`;

const Logo = () => (
  <LogoLink href="/" aria-label="Strident Home">
    <LogoImage
      src="/logo.png"
      alt="Strident"
      width={1400}
      height={917}
    />
  </LogoLink>
);

export default Logo;

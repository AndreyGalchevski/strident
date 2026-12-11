import Link from "next/link";
import { useRouter } from "next/router";
import React, { FunctionComponent, CSSProperties } from "react";
import styled from "styled-components";

const NavLink = styled(Link)<{ $active: boolean }>`
  position: relative;
  display: inline-flex;
  align-items: center;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: ${({ theme, $active }) => ($active ? theme.colors.white : theme.colors.textMuted)};
  padding: 6px 4px;
  transition: color 0.2s ease;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    right: 0;
    bottom: -2px;
    height: 2px;
    background-color: ${({ theme }) => theme.colors.red};
    transform: scaleX(${({ $active }) => ($active ? 1 : 0)});
    transform-origin: center;
    transition: transform 0.22s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.white};

    &::after {
      transform: scaleX(1);
    }
  }
`;

interface MenuItemProps {
  path: string;
  text: string;
  onClick?: () => void;
  style?: CSSProperties;
}

const MenuItem: FunctionComponent<MenuItemProps> = ({
  path,
  text,
  onClick,
  style,
}) => {
  const router = useRouter();
  const isActive =
    path === "/"
      ? router.pathname === "/"
      : router.pathname === path || router.pathname.startsWith(`${path}/`);

  return (
    <NavLink href={path} onClick={onClick} style={style} $active={isActive}>
      {text}
    </NavLink>
  );
};

export default MenuItem;

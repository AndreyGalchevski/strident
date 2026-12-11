import type { CSSProperties, FunctionComponent } from "react";
import styled from "styled-components";

const ToggleButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  padding: 0;
  background: transparent;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.white};
  transition: border-color 0.2s ease, background-color 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.red};
    background-color: ${({ theme }) => theme.colors.redMuted};
  }
`;

const Bars = styled.span<{ $isOpen: boolean }>`
  position: relative;
  width: 20px;
  height: 14px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;

  span {
    display: block;
    width: 100%;
    height: 2px;
    background-color: currentColor;
    border-radius: 1px;
    transition: transform 0.22s ease, opacity 0.22s ease;
    transform-origin: center;
  }

  span:nth-child(1) {
    transform: ${({ $isOpen }) =>
      $isOpen ? "translateY(6px) rotate(45deg)" : "none"};
  }

  span:nth-child(2) {
    opacity: ${({ $isOpen }) => ($isOpen ? 0 : 1)};
  }

  span:nth-child(3) {
    transform: ${({ $isOpen }) =>
      $isOpen ? "translateY(-6px) rotate(-45deg)" : "none"};
  }
`;

interface Props {
  onClick: () => void;
  isOpen?: boolean;
  style?: CSSProperties;
}

const Hamburger: FunctionComponent<Props> = ({
  onClick,
  isOpen = false,
  style,
}) => (
  <ToggleButton
    type="button"
    onClick={onClick}
    style={style}
    aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
    aria-expanded={isOpen}
  >
    <Bars $isOpen={isOpen}>
      <span />
      <span />
      <span />
    </Bars>
  </ToggleButton>
);

export default Hamburger;

import Link from "next/link";
import type {
  ButtonHTMLAttributes,
  FunctionComponent,
  JSX,
  PropsWithChildren,
} from "react";
import styled, { css, keyframes } from "styled-components";

export const buttonStyles = css<{ $isPrimary?: boolean; $fullWidth?: boolean }>`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 22px;
  border-radius: 4px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease,
    transform 0.15s ease, box-shadow 0.2s ease;
  -webkit-tap-highlight-color: transparent;
  width: ${({ $fullWidth }) => ($fullWidth ? "100%" : "auto")};

  ${({ theme, $isPrimary = true }) =>
    $isPrimary
      ? css`
          background-color: ${theme.colors.red};
          color: ${theme.colors.white};
          border: 1px solid ${theme.colors.red};
          box-shadow: 0 4px 14px rgba(217, 22, 22, 0.28);

          &:hover:not(:disabled) {
            background-color: ${theme.colors.redHover};
            border-color: ${theme.colors.redHover};
            transform: translateY(-1px);
            box-shadow: 0 6px 20px rgba(217, 22, 22, 0.42);
          }
        `
      : css`
          background-color: rgba(255, 255, 255, 0.03);
          color: ${theme.colors.white};
          border: 1px solid ${theme.colors.border};

          &:hover:not(:disabled) {
            border-color: ${theme.colors.red};
            background-color: ${theme.colors.redMuted};
            transform: translateY(-1px);
          }
        `}

  &:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

const StyledButton = styled.button<{
  $isPrimary: boolean;
  $fullWidth: boolean;
}>`
  ${buttonStyles}
`;

export const ButtonLink = styled.a<{
  $isPrimary?: boolean;
  $fullWidth?: boolean;
}>`
  ${buttonStyles}
`;

export const ButtonNextLink = styled(Link)<{
  $isPrimary?: boolean;
  $fullWidth?: boolean;
}>`
  ${buttonStyles}
`;

const rotate = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const ButtonSpinner = styled.div`
  display: inline-block;
  width: 20px;
  height: 20px;
  border: 3px solid rgba(255, 255, 255, 0.25);
  border-top-color: ${({ theme }) => theme.colors.white};
  border-radius: 50%;
  animation: ${rotate} 0.8s linear infinite;
`;

export interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  isPrimary?: boolean;
  isLoading?: boolean;
  fullWidth?: boolean;
  icon?: JSX.Element;
}

const Button: FunctionComponent<PropsWithChildren<Props>> = ({
  isPrimary = true,
  isLoading = false,
  fullWidth = false,
  onClick,
  style,
  children,
  icon,
  ...rest
}) => {
  return (
    <StyledButton
      $isPrimary={isPrimary}
      $fullWidth={fullWidth}
      type="button"
      onClick={onClick}
      disabled={isLoading}
      style={style}
      {...rest}
    >
      {isLoading ? (
        <ButtonSpinner />
      ) : (
        <>
          {icon}
          {children}
        </>
      )}
    </StyledButton>
  );
};

export default Button;

import Image from "next/image";
import styled from "styled-components";

export const Card = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.text};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.45);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;

  &:hover {
    border-color: ${({ theme }) => theme.colors.borderAccent};
    box-shadow: 0 14px 36px rgba(0, 0, 0, 0.65);
  }
`;

export const CardContent = styled.div`
  padding: 22px 24px;
  flex: 1 1 auto;
`;

export const CardTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  line-height: 1.25;
  margin: 0 0 12px;
  color: ${({ theme }) => theme.colors.white};
`;

export const CardAction = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  background-color: rgba(255, 255, 255, 0.02);
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  padding: 14px 24px;
`;

export const CardImage = styled(Image)`
  display: block;
  width: 100%;
  height: auto;
`;

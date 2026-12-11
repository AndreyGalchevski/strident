import styled from "styled-components";

export const Grid = styled.div<{ $columns?: number; $minWidth?: string }>`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  width: 100%;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    grid-template-columns: ${({ $columns, $minWidth }) =>
      $minWidth
        ? `repeat(auto-fill, minmax(${$minWidth}, 1fr))`
        : `repeat(${$columns || 2}, minmax(0, 1fr))`};
  }
`;

export const SectionHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 20px;
  padding-bottom: 12px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  display: inline-flex;
  align-items: center;
  gap: 10px;

  &::before {
    content: "";
    display: inline-block;
    width: 4px;
    height: 22px;
    background-color: ${({ theme }) => theme.colors.red};
  }
`;

export const FilterBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 8px;
  margin-bottom: 28px;
`;

export const FilterPill = styled.button<{ $active: boolean }>`
  padding: 8px 16px;
  border-radius: 4px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  cursor: pointer;
  transition: all 0.18s ease;
  border: 1px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.red : theme.colors.border};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.red : theme.colors.surface};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.textMuted};

  &:hover {
    border-color: ${({ theme }) => theme.colors.red};
    color: ${({ theme }) => theme.colors.white};
  }
`;

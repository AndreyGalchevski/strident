import styled from "styled-components";

const Container = styled.div<{ $fluid?: boolean }>`
  width: 100%;
  max-width: ${({ $fluid }) => ($fluid ? "100%" : "1200px")};
  margin: 0 auto;
  padding: ${({ $fluid }) => ($fluid ? "0 0 72px" : "0 20px 72px")};

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    padding: ${({ $fluid }) => ($fluid ? "0 0 96px" : "0 28px 96px")};
  }
`;

export default Container;

import styled from "styled-components";

const ResponsiveText = styled.p`
  margin-top: 0;
  margin-bottom: 16px;
  font-size: 16px;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.text};

  &:last-child {
    margin-bottom: 0;
  }

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    font-size: 17px;
  }
`;

export default ResponsiveText;

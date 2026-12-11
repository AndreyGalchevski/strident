import styled from "styled-components";

import Container from "../styled/Container";
import { Card, CardContent } from "../styled/Card";
import { ButtonNextLink } from "../components/Button/Button";
import Head from "../components/Head";

const Wrapper = styled.div`
  max-width: 680px;
  margin: 56px auto 24px;
  text-align: center;
`;

const Code = styled.p`
  margin: 0 0 8px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 14px;
  letter-spacing: 0.28em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
`;

const Title = styled.h1`
  margin: 0 0 14px;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(2.2rem, 6vw, 3.6rem);
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.08;
`;

const Message = styled.p`
  margin: 0 auto 28px;
  max-width: 480px;
  font-size: 16px;
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px;
`;

const Custom404 = () => (
  <Container>
    <Head
      path="/404"
      pageTitle="Page Not Found | Strident — Israeli Thrash Metal"
      pageDescription="The page you were looking for could not be found on the official Strident website."
      noIndex
    />
    <Wrapper>
      <Card>
        <CardContent style={{ padding: "48px 28px" }}>
          <Code>Error 404</Code>
          <Title>Stage Not Found</Title>
          <Message>
            The page you&rsquo;re looking for has moved or doesn&rsquo;t exist.
            Head back to the pit and explore Strident&rsquo;s music, videos,
            lyrics, and tour dates.
          </Message>
          <Actions>
            <ButtonNextLink href="/" $isPrimary>
              Back to Home
            </ButtonNextLink>
            <ButtonNextLink href="/albums" $isPrimary={false}>
              Albums
            </ButtonNextLink>
            <ButtonNextLink href="/gigs" $isPrimary={false}>
              Gigs
            </ButtonNextLink>
            <ButtonNextLink href="/lyrics" $isPrimary={false}>
              Lyrics
            </ButtonNextLink>
          </Actions>
        </CardContent>
      </Card>
    </Wrapper>
  </Container>
);

export default Custom404;

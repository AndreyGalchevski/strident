import { useMemo, useState } from "react";
import styled from "styled-components";

import Container from "../../styled/Container";
import { Card, CardContent, CardAction } from "../../styled/Card";
import { Grid } from "../../styled/Grid";
import Header from "../../components/Header";
import Button from "../../components/Button";
import lyrics from "../../data/lyrics";
import Head from "../../components/Head";

const ControlsBar = styled.div`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 24px;

  @media (min-width: ${({ theme }) => theme.breakpoints.mobile}) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
  }
`;

const SearchInput = styled.input`
  width: 100%;
  max-width: 380px;
  height: 44px;
  padding: 0 14px;
  border-radius: 4px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  background-color: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.white};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 15px;
  outline: none;
  transition: border-color 0.2s ease;

  &::placeholder {
    color: ${({ theme }) => theme.colors.textMuted};
  }

  &:focus {
    border-color: ${({ theme }) => theme.colors.red};
  }
`;

const ModeToggle = styled.div`
  display: inline-flex;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  overflow: hidden;
  align-self: flex-start;
`;

const ModeBtn = styled.button<{ $active: boolean }>`
  padding: 10px 16px;
  border: none;
  cursor: pointer;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.red : theme.colors.surface};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.textMuted};
  transition: background-color 0.2s ease, color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.white};
  }
`;

const ReaderLayout = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
  align-items: start;

  @media (min-width: ${({ theme }) => theme.breakpoints.small}) {
    grid-template-columns: 300px 1fr;
  }
`;

const TracklistCard = styled(Card)`
  @media (min-width: ${({ theme }) => theme.breakpoints.small}) {
    position: sticky;
    top: 90px;
  }
`;

const TracklistHeader = styled.div`
  padding: 14px 18px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const TrackList = styled.div`
  display: flex;
  flex-direction: column;
`;

const TrackButton = styled.button<{ $active: boolean }>`
  display: flex;
  align-items: center;
  gap: 12px;
  width: 100%;
  text-align: left;
  padding: 12px 18px;
  border: none;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  border-left: 3px solid
    ${({ theme, $active }) => ($active ? theme.colors.red : "transparent")};
  background-color: ${({ theme, $active }) =>
    $active ? theme.colors.redMuted : "transparent"};
  color: ${({ theme, $active }) =>
    $active ? theme.colors.white : theme.colors.textMuted};
  cursor: pointer;
  transition: background-color 0.18s ease, color 0.18s ease;

  &:last-child {
    border-bottom: none;
  }

  &:hover {
    color: ${({ theme }) => theme.colors.white};
    background-color: ${({ theme }) => theme.colors.surfaceElevated};
  }
`;

const TrackNum = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  color: ${({ theme }) => theme.colors.red};
`;

const TrackName = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 16px;
  letter-spacing: 0.05em;
  text-transform: uppercase;
`;

const SheetHeader = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 20px 24px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  background-color: #0d0d10;
`;

const SheetEyebrow = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.red};
  margin-bottom: 4px;
`;

const SheetTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: clamp(1.5rem, 3vw, 2.1rem);
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const LyricText = styled.pre`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  line-height: 1.85;
  color: #e4e0d8;
  white-space: pre-wrap;
  word-break: break-word;
`;

const EmptyNote = styled.div`
  padding: 40px 24px;
  text-align: center;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const Lyrics = () => {
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState<"reader" | "all">("reader");
  const [selectedName, setSelectedName] = useState(lyrics[0]?.name || "");
  const [copiedName, setCopiedName] = useState<string | null>(null);

  const filteredLyrics = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return lyrics;
    return lyrics.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.text.toLowerCase().includes(q)
    );
  }, [query]);

  const activeSong =
    filteredLyrics.find((l) => l.name === selectedName) || filteredLyrics[0];
  const activeIndex = activeSong
    ? filteredLyrics.findIndex((l) => l.name === activeSong.name)
    : -1;

  const handleCopy = async (name: string, text: string) => {
    try {
      await navigator.clipboard.writeText(`${name}\n\n${text}`);
      setCopiedName(name);
      setTimeout(() => setCopiedName(null), 1800);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <Container>
      <Head
        path="/lyrics"
        pageTitle="Strident - Lyrics"
        pageDescription="Strident official lyrics"
      />
      <Header
        eyebrow="Lyric Sheet"
        title="Lyrics"
        subtitle="Official words and battle anthems from Strident's catalog."
      />

      <ControlsBar>
        <SearchInput
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search song titles or lyrics..."
          aria-label="Search lyrics"
        />
        <ModeToggle role="group" aria-label="Lyrics display mode">
          <ModeBtn
            type="button"
            $active={viewMode === "reader"}
            onClick={() => setViewMode("reader")}
          >
            Track Reader
          </ModeBtn>
          <ModeBtn
            type="button"
            $active={viewMode === "all"}
            onClick={() => setViewMode("all")}
          >
            All Songs ({filteredLyrics.length})
          </ModeBtn>
        </ModeToggle>
      </ControlsBar>

      {filteredLyrics.length === 0 ? (
        <Card>
          <EmptyNote>No lyrics match &ldquo;{query}&rdquo;.</EmptyNote>
        </Card>
      ) : viewMode === "reader" && activeSong ? (
        <ReaderLayout>
          <TracklistCard>
            <TracklistHeader>
              Tracklist ({filteredLyrics.length})
            </TracklistHeader>
            <TrackList>
              {filteredLyrics.map((lyric, idx) => (
                <TrackButton
                  key={lyric.name}
                  type="button"
                  $active={lyric.name === activeSong.name}
                  onClick={() => setSelectedName(lyric.name)}
                >
                  <TrackNum>{String(idx + 1).padStart(2, "0")}</TrackNum>
                  <TrackName>{lyric.name}</TrackName>
                </TrackButton>
              ))}
            </TrackList>
          </TracklistCard>

          <Card>
            <SheetHeader>
              <div>
                <SheetEyebrow>
                  Track {String(activeIndex + 1).padStart(2, "0")} of{" "}
                  {String(filteredLyrics.length).padStart(2, "0")}
                </SheetEyebrow>
                <SheetTitle>{activeSong.name}</SheetTitle>
              </div>
              <Button
                isPrimary={false}
                onClick={() => handleCopy(activeSong.name, activeSong.text)}
              >
                {copiedName === activeSong.name ? "Copied!" : "Copy Lyrics"}
              </Button>
            </SheetHeader>
            <CardContent>
              <LyricText>{activeSong.text.trim()}</LyricText>
            </CardContent>
            <CardAction>
              <Button
                isPrimary={false}
                disabled={activeIndex <= 0}
                onClick={() =>
                  setSelectedName(filteredLyrics[activeIndex - 1].name)
                }
              >
                ← Previous
              </Button>
              <Button
                isPrimary={false}
                disabled={activeIndex >= filteredLyrics.length - 1}
                onClick={() =>
                  setSelectedName(filteredLyrics[activeIndex + 1].name)
                }
              >
                Next →
              </Button>
            </CardAction>
          </Card>
        </ReaderLayout>
      ) : (
        <Grid $columns={2}>
          {filteredLyrics.map((lyric, idx) => (
            <Card key={lyric.name}>
              <SheetHeader>
                <div>
                  <SheetEyebrow>
                    Track {String(idx + 1).padStart(2, "0")}
                  </SheetEyebrow>
                  <SheetTitle style={{ fontSize: 22 }}>{lyric.name}</SheetTitle>
                </div>
                <Button
                  isPrimary={false}
                  onClick={() => handleCopy(lyric.name, lyric.text)}
                >
                  {copiedName === lyric.name ? "Copied!" : "Copy"}
                </Button>
              </SheetHeader>
              <CardContent>
                <LyricText>{lyric.text.trim()}</LyricText>
              </CardContent>
            </Card>
          ))}
        </Grid>
      )}
    </Container>
  );
};

export default Lyrics;

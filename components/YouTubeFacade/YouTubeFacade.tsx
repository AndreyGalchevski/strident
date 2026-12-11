import Image from "next/image";
import { useState } from "react";
import styled from "styled-components";

const Frame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  background-color: #070709;
  overflow: hidden;
`;

const StyledIframe = styled.iframe`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  border: 0;
  display: block;
`;

const FacadeButton = styled.button`
  position: relative;
  width: 100%;
  height: 100%;
  padding: 0;
  border: none;
  background-color: #070709;
  cursor: pointer;
  display: block;
  overflow: hidden;

  img {
    transition: transform 0.35s ease, filter 0.35s ease;
    filter: brightness(0.82) contrast(1.06);
  }

  &:hover img {
    transform: scale(1.03);
    filter: brightness(0.95) contrast(1.08);
  }
`;

const PlayOverlay = styled.span`
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: radial-gradient(
    circle at center,
    rgba(9, 9, 11, 0.18) 0%,
    rgba(9, 9, 11, 0.55) 100%
  );
`;

const PlayBadge = styled.span`
  width: 68px;
  height: 48px;
  border-radius: 10px;
  background-color: rgba(217, 22, 22, 0.92);
  border: 1px solid rgba(255, 255, 255, 0.25);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.65);
  transition: transform 0.2s ease, background-color 0.2s ease;

  ${FacadeButton}:hover & {
    transform: scale(1.08);
    background-color: ${({ theme }) => theme.colors.redHover};
  }
`;

const PlayTriangle = styled.span`
  width: 0;
  height: 0;
  margin-left: 4px;
  border-style: solid;
  border-width: 10px 0 10px 18px;
  border-color: transparent transparent transparent #f4f1ea;
`;

interface Props {
  youtubeId: string;
  title: string;
  priority?: boolean;
}

const YouTubeFacade = ({ youtubeId, title, priority = false }: Props) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <Frame>
      {isLoaded ? (
        <StyledIframe
          title={title}
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <FacadeButton
          type="button"
          onClick={() => setIsLoaded(true)}
          aria-label={`Play video: ${title}`}
        >
          <Image
            src={`https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 560px"
            style={{ objectFit: "cover" }}
            loading={priority ? "eager" : undefined}
            fetchPriority={priority ? "high" : undefined}
          />
          <PlayOverlay>
            <PlayBadge aria-hidden="true">
              <PlayTriangle />
            </PlayBadge>
          </PlayOverlay>
        </FacadeButton>
      )}
    </Frame>
  );
};

export default YouTubeFacade;

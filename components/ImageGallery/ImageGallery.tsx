import Image from "next/image";
import { type TouchEvent, useState } from "react";
import styled from "styled-components";
import type { HomeImage } from "../../data/homeImages";
import { blurredCloudinary } from "../../utils/cloudinary";

const GalleryContainer = styled.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  background-color: ${({ theme }) => theme.colors.surface};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 6px;
  overflow: hidden;
  box-shadow: 0 14px 40px rgba(0, 0, 0, 0.55);
`;

const StageFrame = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 10;
  max-height: 68vh;
  background-color: #070709;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const BlurredBackdrop = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(26px) brightness(0.3);
  transform: scale(1.12);
  pointer-events: none;
`;

const ForegroundWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  z-index: 1;
`;

const CaptionOverlay = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 2;
  padding: 28px 20px 14px;
  background: linear-gradient(
    180deg,
    transparent 0%,
    rgba(9, 9, 11, 0.88) 70%,
    rgba(9, 9, 11, 0.96) 100%
  );
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const CaptionText = styled.span`
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 14px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
`;

const CounterBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.colors.red};
  background-color: rgba(9, 9, 11, 0.75);
  border: 1px solid ${({ theme }) => theme.colors.border};
  padding: 4px 10px;
  border-radius: 3px;
  white-space: nowrap;
`;

const ArrowButton = styled.button<{ $side: "left" | "right" }>`
  position: absolute;
  top: 50%;
  ${({ $side }) => ($side === "left" ? "left: 12px;" : "right: 12px;")}
  transform: translateY(-50%);
  z-index: 3;
  width: 42px;
  height: 42px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: rgba(9, 9, 11, 0.75);
  color: ${({ theme }) => theme.colors.white};
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.red};
    border-color: ${({ theme }) => theme.colors.red};
  }
`;

const ThumbnailStrip = styled.div`
  display: flex;
  gap: 10px;
  padding: 12px 14px;
  background-color: #0b0b0e;
  border-top: 1px solid ${({ theme }) => theme.colors.border};
  overflow-x: auto;
  overflow-y: hidden;
  scrollbar-width: thin;
  scrollbar-color: ${({ theme }) => `${theme.colors.red} transparent`};
  -webkit-overflow-scrolling: touch;
  scroll-behavior: smooth;
`;

const ThumbnailButton = styled.button<{ $active: boolean }>`
  position: relative;
  flex: 0 0 auto;
  width: 68px;
  height: 52px;
  padding: 0;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  background: #09090b;
  border: 2px solid
    ${({ theme, $active }) =>
      $active ? theme.colors.red : theme.colors.border};
  opacity: ${({ $active }) => ($active ? 1 : 0.6)};
  transition: border-color 0.2s ease, opacity 0.2s ease, transform 0.2s ease;

  &:hover {
    opacity: 1;
    border-color: ${({ theme, $active }) =>
      $active ? theme.colors.red : theme.colors.grey};
  }
`;

interface Props {
  images: HomeImage[];
}

export default function ImageGallery({ images }: Props) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [startX, setStartX] = useState(0);

  if (!images.length) return null;

  const activeImage = images[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? images.length - 1 : prevIndex - 1,
    );
  };

  const handleNext = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === images.length - 1 ? 0 : prevIndex + 1,
    );
  };

  const handleDragStart = (e: TouchEvent<HTMLDivElement>) => {
    setStartX(e.touches[0].clientX);
  };

  const handleDragEnd = (e: TouchEvent<HTMLDivElement>) => {
    const endX = e.changedTouches[0].clientX;
    if (startX - endX > 50) handleNext();
    if (endX - startX > 50) handlePrev();
  };

  const paddedIndex = String(currentIndex + 1).padStart(2, "0");
  const paddedTotal = String(images.length).padStart(2, "0");

  return (
    <GalleryContainer>
      <StageFrame onTouchStart={handleDragStart} onTouchEnd={handleDragEnd}>
        <BlurredBackdrop
          src={blurredCloudinary(activeImage.src)}
          alt=""
          aria-hidden="true"
          loading="lazy"
        />
        <ForegroundWrapper>
          <Image
            src={activeImage.src}
            alt={activeImage.alt}
            fill
            sizes="(max-width: 768px) 100vw, 1140px"
            style={{ objectFit: "contain" }}
          />
        </ForegroundWrapper>

        <ArrowButton
          type="button"
          $side="left"
          onClick={handlePrev}
          aria-label="Previous photo"
        >
          ‹
        </ArrowButton>
        <ArrowButton
          type="button"
          $side="right"
          onClick={handleNext}
          aria-label="Next photo"
        >
          ›
        </ArrowButton>

        <CaptionOverlay>
          <CaptionText>{activeImage.alt}</CaptionText>
          <CounterBadge>
            {paddedIndex} / {paddedTotal}
          </CounterBadge>
        </CaptionOverlay>
      </StageFrame>

      <ThumbnailStrip>
        {images.map((image, index) => (
          <ThumbnailButton
            key={image.src}
            type="button"
            $active={index === currentIndex}
            onClick={() => setCurrentIndex(index)}
            aria-label={`View photo ${index + 1}: ${image.alt}`}
          >
            <Image
              src={image.thumbnail}
              alt={image.alt}
              fill
              sizes="68px"
              style={{ objectFit: "cover" }}
            />
          </ThumbnailButton>
        ))}
      </ThumbnailStrip>
    </GalleryContainer>
  );
}

import Image from "next/image";
import { useMemo, useState } from "react";
import styled from "styled-components";
import { buttonStyles } from "../components/Button/Button";
import Head from "../components/Head";
import Header from "../components/Header";
import EuroIcon from "../components/icons/Euro";
import ShoppingCartIcon from "../components/icons/ShoppingCart";
import merchandises, { type Merchandise } from "../data/merchandises";
import { Card, CardAction, CardContent } from "../styled/Card";
import Container from "../styled/Container";
import { FilterBar, FilterPill, Grid } from "../styled/Grid";
import { optimizeCloudinary } from "../utils/cloudinary";
import { buildBreadcrumbJsonLd, SITE_URL } from "../utils/seo";

type MerchFilter = "All" | Merchandise["type"];

const MerchCard = styled(Card).attrs({ as: "a" })`
  cursor: pointer;
  text-decoration: none;

  &:hover {
    transform: translateY(-4px);
  }
`;

const BuyLabel = styled.span<{ $isPrimary?: boolean; $fullWidth?: boolean }>`
  ${buttonStyles}

  ${MerchCard}:hover & {
    background-color: ${({ theme }) => theme.colors.redHover};
    border-color: ${({ theme }) => theme.colors.redHover};
    box-shadow: 0 6px 20px rgba(217, 22, 22, 0.42);
  }
`;

const ProductStage = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1 / 1;
  background-color: #0b0b0e;
  border-bottom: 1px solid ${({ theme }) => theme.colors.border};
  overflow: hidden;

  img {
    transition: transform 0.35s ease;
  }

  ${MerchCard}:hover & img {
    transform: scale(1.04);
  }
`;

const TypeBadge = styled.span`
  position: absolute;
  top: 12px;
  right: 12px;
  z-index: 2;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  background-color: rgba(9, 9, 11, 0.85);
  border: 1px solid ${({ theme }) => theme.colors.borderAccent};
  padding: 4px 10px;
  border-radius: 3px;
`;

const ProductHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 12px;
`;

const ProductTitle = styled.h2`
  margin: 0;
  font-family: ${({ theme }) => theme.fonts.display};
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.white};
  line-height: 1.2;
`;

const PriceBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 3px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 16px;
  color: ${({ theme }) => theme.colors.white};
  background-color: ${({ theme }) => theme.colors.redMuted};
  border: 1px solid ${({ theme }) => theme.colors.borderAccent};
  padding: 5px 10px;
  border-radius: 4px;
  white-space: nowrap;
`;

const ProductSub = styled.p`
  margin: 8px 0 0;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const merchJsonLd = [
  buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "Merch", path: "/merch" },
  ]),
  {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Strident Official Merchandise",
    url: `${SITE_URL}/merch`,
    itemListElement: merchandises.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: `Strident — ${item.name} (${item.type})`,
        description: `Official Strident ${item.type}: ${item.name}. Available worldwide via Bandcamp.`,
        image: optimizeCloudinary(item.image, { width: 800 }),
        brand: {
          "@type": "Brand",
          name: "Strident",
        },
        offers: {
          "@type": "Offer",
          url: item.url,
          priceCurrency: "EUR",
          price: String(item.price),
          availability: "https://schema.org/InStock",
        },
      },
    })),
  },
];

const Merch = () => {
  const [selectedType, setSelectedType] = useState<MerchFilter>("All");

  const types = useMemo<MerchFilter[]>(() => {
    const unique = Array.from(new Set(merchandises.map((m) => m.type)));
    return ["All", ...unique];
  }, []);

  const filtered = useMemo(() => {
    if (selectedType === "All") return merchandises;
    return merchandises.filter((m) => m.type === selectedType);
  }, [selectedType]);

  return (
    <Container>
      <Head
        path="/merch"
        pageTitle="Official Merch & Store | Strident — Israeli Thrash Metal"
        pageDescription="Shop official Strident thrash metal merch on Bandcamp: LIVE DIE THRASH and TTFD T-shirts, physical CDs, and digital albums March Of Plague and On The Aim."
        jsonLd={merchJsonLd}
      />
      <Header
        eyebrow="Bandcamp Store"
        title="Merch"
        subtitle="Official Strident shirts, physical CDs, and lossless digital releases."
      />

      <FilterBar role="tablist" aria-label="Filter merchandise by category">
        {types.map((type) => (
          <FilterPill
            key={type}
            type="button"
            $active={selectedType === type}
            onClick={() => setSelectedType(type)}
          >
            {type}
          </FilterPill>
        ))}
      </FilterBar>

      <Grid $minWidth="290px">
        {filtered.map((merchandise, index) => (
          <MerchCard
            key={`${merchandise.name}-${merchandise.type}`}
            href={merchandise.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <ProductStage>
              <TypeBadge>{merchandise.type}</TypeBadge>
              <Image
                src={optimizeCloudinary(merchandise.image, { width: 720 })}
                alt={`Strident ${merchandise.name} — Official ${merchandise.type}`}
                fill
                loading={index < 3 ? "eager" : undefined}
                sizes="(max-width: 768px) 95vw, 360px"
                style={{ objectFit: "cover" }}
              />
            </ProductStage>

            <CardContent>
              <ProductHeader>
                <ProductTitle>{merchandise.name}</ProductTitle>
                <PriceBadge>
                  <EuroIcon width={15} height={15} color="#d91616" />
                  <span>{merchandise.price}</span>
                </PriceBadge>
              </ProductHeader>
              <ProductSub>
                Official {merchandise.type} • Ships via Bandcamp
              </ProductSub>
            </CardContent>

            <CardAction>
              <BuyLabel $isPrimary $fullWidth>
                <ShoppingCartIcon width={18} height={18} color="#f4f1ea" />
                <span>Buy on Bandcamp</span>
              </BuyLabel>
            </CardAction>
          </MerchCard>
        ))}
      </Grid>
    </Container>
  );
};

export default Merch;

import styled from "styled-components";

/* PAGE WRAPPER */
export const HomePage = styled.main`
  display: flex;
  flex-direction: column;
  gap: 80px;
`;

/* HERO */
export const Hero = styled.section`
  margin-top: 20px;
  background: #f5f5f5;
  border-radius: 24px;
  padding: 60px;
  display: flex;
  justify-content: space-between;
  align-items: center;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 20px;
  }
`;

export const HeroContent = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;
`;

export const HeroTitle = styled.h1`
  font-size: 40px;
  font-weight: 600;
  line-height: 1.2;
`;

export const HeroBadge = styled.span`
  display: inline-block;
  margin-top: 20px;
  padding: 8px 20px;
  background: #333;
  color: #fff;
  border-radius: 20px;
`;

/* SECTION */
export const Section = styled.section`
  display: flex;
  flex-direction: column;
  gap: 30px;
`;

/* SECTION HEADER */
export const SectionHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;

  h2 {
    font-size: 28px;
    font-weight: 600;
  }

  button {
    background: transparent;
    border: 1px solid #ccc;
    padding: 8px 16px;
    border-radius: 20px;
    cursor: pointer;
  }
`;

/* CATALOG GRID */
export const CatalogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
  justify-content: center;
`;

export const CatalogCard = styled.div`
  background: #f5f5f5;
  border-radius: 16px;
  height: 250px;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  p {
    margin-top: 8px;
    font-weight: 600;
  }
`;

/* WHY GRID */
export const WhyGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;

  div {
    background: #f5f5f5;
    padding: 30px;
    border-radius: 16px;
    font-weight: 600;
    text-align: center;
  }
`;

/* PRODUCTS GRID */
export const ProductsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
`;

export const ProductCard = styled.div`
  text-align: center;
  padding: 12px;
  background: #fff;
  border-radius: 12px;

  img {
    width: 100%;
    height: 160px;
    object-fit: contain;
  }

  p {
    margin: 8px 0;
  }

  strong {
    font-weight: 600;
  }
`;

/* BRANDS */
export const Brands = styled.div`
  display: flex;
  gap: 30px;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;

  img {
    max-width: 160px;
    width: 100%;
    object-fit: contain;
  }
`;

/* BLOG */
export const BlogGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
`;

export const BlogCard = styled.div`
  img {
    width: 100%;
    border-radius: 16px;
  }

  p {
    margin-top: 8px;
  }
`;

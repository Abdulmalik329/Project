import styled from "styled-components";

/* PAGE */
export const Page = styled.section`
  margin-top: 60px;
`;

/* CONTAINER (max-w-7xl mx-auto px-4) */
export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 16px;
`;

/* BREADCRUMB (flex items-center gap-3 mb-10) */
export const Breadcrumb = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
  font-size: 14px;
  color: #666;

  img {
    width: 12px;
  }
`;

/* TITLE (text-5xl font-semibold mb-10) */
export const Title = styled.h1`
  font-size: 56px;
  font-weight: 600;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 32px;
  }
`;

/* FLEX (flex gap-20) */
export const Flex = styled.div`
  display: flex;
  gap: 80px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 40px;
  }
`;

/* CARD (bg-gray-100 rounded-2xl p-8) */
export const Card = styled.div`
  background: #f5f5f5;
  border-radius: 16px;
  padding: 32px;
`;

/* BIG TEXT (text-5xl font-bold) */
export const Big = styled.p`
  font-size: 48px;
  font-weight: 700;
`;

/* TEXT (text-lg leading-relaxed) */
export const Text = styled.p`
  font-size: 18px;
  line-height: 1.6;
  color: #333;

  @media (max-width: 768px) {
    font-size: 16px;
  }
`;

/* GRID (grid grid-cols-3 gap-5) */
export const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 20px;
`;
/* WRAPPER */
export const Wrapper = styled.div`
  display: flex;
  gap: 80px;
  margin-top: 40px;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 40px;
  }
`;

/* LEFT */
export const Left = styled.div`
  flex: 1;
`;

/* RIGHT */
export const Right = styled.div`
  flex: 1;
`;

/* STATS */
export const Stats = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 20px;
  margin-top: 40px;

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
  }
`;

/* STAT CARD */
export const StatCard = styled.div`
  background: #f5f5f5;
  border-radius: 16px;
  padding: 24px;
  text-align: center;
`;

/* STAT BIG */
export const StatBig = styled.div`
  font-size: 32px;
  font-weight: 700;
  color: #000;
`;

/* STAT SMALL */
export const StatSmall = styled.div`
  font-size: 14px;
  color: #666;
  margin-top: 8px;
`;

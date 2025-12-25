import styled from "styled-components";

/* PAGE */
export const ShippingSection = styled.section`
  margin-top: 60px;
`;

/* BREADCRUMB */
export const Breadcrumb = styled.p`
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 40px;
  font-size: 14px;
  color: #666;

  span {
    cursor: pointer;
  }

  img {
    width: 12px;
    height: 12px;
  }
`;

/* CONTENT */
export const Wrapper = styled.div`
  max-width: 800px;
`;

/* TITLE */
export const Title = styled.h1`
  font-size: 48px;
  margin-bottom: 40px;

  @media (max-width: 768px) {
    font-size: 28px;
  }
`;

/* BLOCK */
export const Block = styled.div`
  margin-bottom: 32px;

  h3 {
    font-size: 24px;
    margin-bottom: 12px;
  }

  p {
    font-size: 18px;
    line-height: 1.6;
    color: #333;

    @media (max-width: 768px) {
      font-size: 16px;
    }
  }
`;

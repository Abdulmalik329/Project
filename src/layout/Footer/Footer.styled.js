import styled from "styled-components";

export const FooterWrapper = styled.footer`
  background: #f5f5f5;
  padding: 60px 0;
  color: #454545;
  margin-top: 80px;

  width: 100vw;
  position: relative;
  left: 50%;
  right: 50%;
  margin-left: -50vw;
  margin-right: -50vw;
`;

export const Container = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 1fr;
  gap: 40px;
  padding: 0 20px;

  @media (max-width: 900px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 500px) {
    grid-template-columns: 1fr;
  }
`;

export const Column = styled.div``;

export const Column1 = styled.div`
  display: flex;
  flex-direction: column;
`;

export const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 15px;

  img {
    width: 32px;
  }
`;

export const Phone = styled.p`
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 15px;
`;

export const Payments = styled.div`
  display: flex;
  gap: 10px;
  font-weight: 600;
  margin-bottom: 20px;
`;

export const Policies = styled.div`
  p {
    font-size: 14px;
    margin-bottom: 8px;
    cursor: pointer;
    color: gray;
    font-weight: 600;
  }
`;

export const Socials = styled.div`
  display: flex;
  gap: 10px;
  margin-top: 15px;

  span {
    width: 32px;
    height: 32px;
    border: 1px solid #ccc;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    cursor: pointer;
  }
`;

export const Title = styled.h4`
  font-size: 16px;
  margin-bottom: 15px;
`;

export const List = styled.ul`
  list-style: none;
  display: grid;
  gap: 10px;
  padding: 0;
`;

export const ListItem = styled.li`
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  color: gray;
`;

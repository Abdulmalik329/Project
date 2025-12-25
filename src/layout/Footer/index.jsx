import React from "react";
import {
  FooterWrapper,
  Container,
  Column,
  Column1,
  Logo,
  Phone,
  Payments,
  Policies,
  Socials,
  Title,
  List,
  ListItem,
} from "./Footer.styled";

import logo from "../../assets/vector2.png";
import visa from "../../assets/visa.png";

function Footer() {
  return (
    <FooterWrapper>
      <Container>
        <Column1>
          <Logo>
            <img src={logo} alt="NORNLIGHT" />
            <span>NORNLIGHT</span>
          </Logo>

          <Phone>8 (800) 890-46-56</Phone>

          <Payments>
            <img src={visa} alt="visa" />
          </Payments>

          <Policies>
            <p>Политика конфиденциальности</p>
            <p>Пользовательское соглашение</p>
          </Policies>

          <Socials>
            <span>VK</span>
            <span>VK</span>
            <span>VK</span>
          </Socials>
        </Column1>

        <Column>
          <Title>Покупателям</Title>
          <List>
            <ListItem>О компании</ListItem>
            <ListItem>Доставка и оплата</ListItem>
            <ListItem>Возврат</ListItem>
            <ListItem>Гарантии</ListItem>
            <ListItem>Контакты</ListItem>
            <ListItem>Блог</ListItem>
          </List>
        </Column>

        <Column>
          <Title>Товары</Title>
          <List>
            <ListItem>Люстры</ListItem>
            <ListItem>Светильники</ListItem>
            <ListItem>Бра</ListItem>
            <ListItem>Торшеры</ListItem>
            <ListItem>Комплектующие</ListItem>
            <ListItem>Настольные лампы</ListItem>
          </List>
        </Column>

        <Column>
          <Title />
          <List>
            <ListItem>Споты</ListItem>
            <ListItem>Трековые светильники</ListItem>
            <ListItem>Уличные светильники</ListItem>
            <ListItem>Технические светильники</ListItem>
            <ListItem>Светодиодные ленты</ListItem>
          </List>
        </Column>
      </Container>
    </FooterWrapper>
  );
}

export default Footer;

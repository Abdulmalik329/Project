import React from "react";
import arrow from "../../assets/vector1.png";

import {
  Page,
  Breadcrumb,
  Wrapper,
  Left,
  Right,
  Stats,
  StatCard,
  StatBig,
  StatSmall,
} from "./About.styled";

function About() {
  return (
    <Page>
      <Breadcrumb>
        <span>Главная</span>
        <img src={arrow} alt=">" />
        <span>О компании</span>
      </Breadcrumb>

      <Wrapper>
        <Left>
          <h1>О компании</h1>

          <Stats>
            <StatCard>
              <StatBig>170+</StatBig>
              <StatSmall>Товаров</StatSmall>
            </StatCard>

            <StatCard>
              <StatBig>1000+</StatBig>
              <StatSmall>Довольных клиентов</StatSmall>
            </StatCard>

            <StatCard>
              <StatBig>10 лет</StatBig>
              <StatSmall>на рынке</StatSmall>
            </StatCard>
          </Stats>
        </Left>

        <Right>
          <p>
            Интернет-магазин NORNLIGHT предлагает широкий ассортимент
            светильников для освещения вашего дома или офиса. У нас вы найдете
            разнообразные модели светильников, от современных и стильных до
            классических и элегантных. Мы предлагаем качественные и надежные
            светильники от лучших производителей, которые подарят вам комфорт и
            уют.
            <br />
            <br />
            Покупая светильники в нашем интернет-магазине, вы получаете отличное
            соотношение цены и качества. Мы осуществляем доставку по всей
            России, чтобы каждый клиент мог насладиться прекрасным светом и
            удобством покупки онлайн. Обратитесь к нам сегодня и превратите ваш
            дом в оазис тепла и света с NORNLIGHT!
          </p>
        </Right>
      </Wrapper>
    </Page>
  );
}

export default About;

import React from "react";
import arrow from "../../assets/vector1.png";

import { ShippingSection, Breadcrumb, Wrapper, Title, Block } from "./Shipping.styled";

function Shipping() {
  return (
    <ShippingSection>
      <Breadcrumb>
        <span>Главная</span>
        <img src={arrow} alt=">" />
        <span>Доставка и оплата</span>
      </Breadcrumb>

      <Wrapper>
        <Title>Доставка и оплата</Title>

        <Block>
          <h3>Доставка</h3>
          <p>Доставка по Москве и регионам РФ. Сроки 4–6 недель.</p>
        </Block>

        <Block>
          <h3>Курьерская доставка</h3>
          <p>Бесплатно от 5 000 ₽ в пределах МКАД.</p>
        </Block>

        <Block>
          <h3>Самовывоз</h3>
          <p>Москва, Дмитровское шоссе 100с2</p>
        </Block>
      </Wrapper>
    </ShippingSection>
  );
}

export default Shipping;

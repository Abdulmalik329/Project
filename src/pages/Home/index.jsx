import React from "react";

import {
  HomePage,
  Hero,
  HeroBadge,
  Section,
  SectionHeader,
  CatalogGrid,
  CatalogCard,
  WhyGrid,
  ProductsGrid,
  ProductCard,
  Brands,
  BlogGrid,
  BlogCard,
} from "./Home.styled";

import heroImg from "../../assets/hero.png";
import cat1 from "../../assets/cat1.png";
import cat2 from "../../assets/cat2.png";
import cat3 from "../../assets/cat3.png";
import cat4 from "../../assets/cat4.png";
import cat5 from "../../assets/cat5.png";
import cat6 from "../../assets/cat6.png";
import product from "../../assets/product.png";
import blog1 from "../../assets/blog1.png";
import blog2 from "../../assets/blog2.png";
import blog3 from "../../assets/blog3.png";
import brand1 from "../../assets/brand1.png";
import brand2 from "../../assets/brand2.png";
import brand3 from "../../assets/brand3.png";

function Home() {
  return (
    <HomePage>
      <Hero>
        <div>
          <h1>
            Скидка 15% <br />
            на все подвесные <br />
            светильники
          </h1>
          <HeroBadge>до 5 февраля</HeroBadge>
        </div>
        <img src={heroImg} alt="Hero" />
      </Hero>

      <Section>
        <SectionHeader>
          <h2>Каталог</h2>
          <button>Весь каталог →</button>
        </SectionHeader>

        <CatalogGrid>
          {[cat1, cat2, cat3, cat4, cat5, cat6].map((img, i) => (
            <CatalogCard key={i}>
              <img src={img} alt="" />
              <p>От 5 400 ₽</p>
            </CatalogCard>
          ))}
        </CatalogGrid>
      </Section>

      <Section>
        <SectionHeader>
          <h2>Почему NORNLIGHT?</h2>
        </SectionHeader>

        <WhyGrid>
          <div>Только проверенные бренды</div>
          <div>Самые низкие цены</div>
          <div>Быстрая доставка</div>
          <div>Большой ассортимент</div>
        </WhyGrid>
      </Section>

      <Section>
        <SectionHeader>
          <h2>Популярные товары</h2>
          <button>Все товары →</button>
        </SectionHeader>

        <ProductsGrid>
          {[...Array(8)].map((_, i) => (
            <ProductCard key={i}>
              <img src={product} alt="" />
              <p>Встраиваемый светильник Novotech</p>
              <strong>6 399 ₽</strong>
            </ProductCard>
          ))}
        </ProductsGrid>
      </Section>

      <Section>
        <h2>Только проверенные бренды</h2>
        <Brands>
          <img src={brand1} />
          <img src={brand2} />
          <img src={brand3} />
          <img src={brand1} />
        </Brands>
      </Section>

      <Section>
        <SectionHeader>
          <h2>Блог</h2>
          <button>Перейти в блог →</button>
        </SectionHeader>

        <BlogGrid>
          {[blog1, blog2, blog3].map((img, i) => (
            <BlogCard key={i}>
              <img src={img} />
              <p>Как правильно осветить дом снаружи?</p>
            </BlogCard>
          ))}
        </BlogGrid>
      </Section>
    </HomePage>
  );
}

export default Home;

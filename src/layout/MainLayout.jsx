import React from "react";
import { Outlet } from "react-router-dom";
import { LayoutWrapper } from "./Layout.styled";
import Navbar from "./Navbar";
import Footer from "./Footer";

function MainLayout() {
  return (
    <LayoutWrapper>
      <Navbar />
      <Outlet />
      <Footer />
    </LayoutWrapper>
  );
}

export default MainLayout;

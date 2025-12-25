import React from "react";
import { Routes, Route } from "react-router-dom";

import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import About from "./pages/About";
import Shipping from "./pages/Shipping";
import Return from "./pages/Return";
import Guarantee from "./pages/Guarantee";
import Contacts from "./pages/Contacts";
import Blog from "./pages/Blog";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shipping" element={<Shipping />} />
        <Route path="return" element={<Return />} />
        <Route path="guarantee" element={<Guarantee />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="blog" element={<Blog />} />
      </Route>
    </Routes>
  );
}

export default App;

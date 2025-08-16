import React, { useEffect } from "react";
import "./App.css";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Navbar from "../components/main/Navbar/Navbar";
import Footer from "../components/main/footer/footer";
import Blog from "../pages/Blog";
import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

// Swiper CSS
import "swiper/css"; // asosiy
import "swiper/css/navigation"; // agar navigation ishlatsa
import "swiper/css/pagination"; // agar pagination ishlatsa

// Modul importlari
import { Navigation, Pagination } from "swiper/modules";

const App = () => {
  const [dark, setDark] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShow(window.scrollY > 200);
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const [activeSection, setActiveSection] = useState("home");

  console.log(activeSection);
  
  const handleScroll = () => {
    const scrollY = window.scrollY;
    const sections = ["home", "about", "blog"];
    sections.forEach((section) => {
      const el = document.getElementById(section);
      if (el) {
        const offsetTop = el.offsetTop;
        const offsetHeight = el.offsetHeight;
        if (
          scrollY >= offsetTop - 100 &&
          scrollY < offsetTop + offsetHeight - 100
        ) {
          setActiveSection(section);
        }
      }
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };
  scrollToSection();
  return (
    <div className="container">
      <BrowserRouter>
        <Navbar dark={dark} darkset={setDark} />
        <div className={dark == true ? "modal active" : "modal"}>
          <div className="text">
            <h1>
              <span>i</span>Teach
            </h1>
            <i className="fa-solid fa-xmark" onClick={() => setDark(!dark)}></i>
          </div>
          <div className="text-2">
            <ul>
              <li>
                <NavLink to={'/'}>Home</NavLink>
              </li>
              <li>
                <NavLink to={'/about'}>About Us</NavLink>
              </li>
              <li>Our Work</li>
              <li>Clients</li>
              <li>
                <NavLink to={'/blog'}>Our Blog</NavLink>
              </li>
              <li>Contact Us</li>
              <button>Get started</button>
            </ul>
          </div>
        </div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path={"/blog"} element={<Blog />} />
        </Routes>
        <Footer />
      </BrowserRouter>
      {show && (
        <button
          className="scroll-btn"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="fa-solid fa-chevron-up"></i>
        </button>
      )}
    </div>
  );
};

export default App;

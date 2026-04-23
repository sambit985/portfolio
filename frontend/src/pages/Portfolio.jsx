import React from "react";
import Header from "../components/portfolio/Header";
import Hero from "../components/portfolio/Hero";
import About from "../components/portfolio/About";
import Skills from "../components/portfolio/Skills";
import Experience from "../components/portfolio/Experience";
import Projects from "../components/portfolio/Projects";
import Certificates from "../components/portfolio/Certificates";
import Hobbies from "../components/portfolio/Hobbies";
import Contact from "../components/portfolio/Contact";
import Footer from "../components/portfolio/Footer";

const Portfolio = () => {
  return (
    <div className="relative">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Certificates />
        <Hobbies />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Portfolio;



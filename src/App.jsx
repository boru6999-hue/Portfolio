import React from "react";
import Hero from "./components/Hero";
import Bg from "./components/bg";
import About from "./components/About";
import Skills from "./components/Skills";
import ProjectSection from "./components/ProjectSection";
import Contact from "./components/Contact";



export default function App() {
  return (
    <div className="min-h-screen bg-black">
      <Hero />
      <Bg />

      <About />

     
      <Skills />

      <ProjectSection />

      <Contact />


    </div>
  );
}

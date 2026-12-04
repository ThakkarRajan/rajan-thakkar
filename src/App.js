import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Resume from "./components/Resume";
import Footer from "./components/Footer";

import Timeline from "./components/Timeline";

import ProjectsPage from "./components/ProjectsPage";
import Blog from "./components/Blog";
import ContactPage from "./components/ContactPage";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <>
      <Navbar />
      <ScrollToTop />
      <main id="main-content">
        <Hero />
        <Timeline />
        <ProjectsPage />
        <Resume />
        <ContactPage />
        <Blog />
      </main>
      <Footer />
    </>
  );
}

export default App;

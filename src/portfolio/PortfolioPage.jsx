import "./portfolio.css";
import { portfolioData } from "./data/portfolio-data";
import TopBar from "./components/TopBar";
import ScrollLine from "./components/ScrollLine";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function PortfolioPage() {
  return (
    <div
      id="portfolio-page"
      dir="rtl"
      lang="fa"
      className="portfolio min-h-screen bg-paper font-vazir text-ink"
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:start-5 focus:top-3 focus:z-[60] focus:rounded-portfolio focus:bg-surface focus:px-4 focus:py-2 focus:text-small focus:text-ink"
      >
        {portfolioData.ui.skipLinkLabel}
      </a>

      <ScrollLine />
      <TopBar />

      <main
        id="main-content"
        className="mx-auto w-full max-w-3xl px-5 sm:px-8"
      >
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Contact />
      </main>

      <div className="mx-auto w-full max-w-3xl px-5 sm:px-8">
        <Footer />
      </div>
    </div>
  );
}

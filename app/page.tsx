import "./sky.css";
import "./stories.css";
import FloatingNav from "./components/FloatingNav";
import Hero from "./components/Hero";
import Stories from "./components/Stories";
import Experience from "./components/Experience";
import About from "./components/About";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <FloatingNav />
      <main id="main">
        <Hero />
        <Stories />
        <Experience />
        <About />
      </main>
      <Footer />
    </>
  );
}

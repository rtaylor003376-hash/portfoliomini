import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import About from "./pages/About";
import Contact from "./pages/Contact";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="*"
          element={
            <div
              style={{
                textAlign: "center",
                paddingTop: "30vh",
                fontFamily: "var(--font-mono)",
                color: "var(--muted)",
              }}
            >
              <h2 style={{ fontSize: "4rem", color: "var(--text)" }}>404</h2>
              <p style={{ marginTop: "1rem" }}>Page not found.</p>
            </div>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

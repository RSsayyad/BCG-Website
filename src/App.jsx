import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import Industries from "./pages/Industries";
import Approach from "./pages/Approach";
import Insights from "./pages/Insights";
import Careers from "./pages/Careers";
import Contact from "./pages/Contact";

// Helper static pages for footer links
const Privacy = () => (
  <div className="container section-padding" style={{ marginTop: "var(--header-height)", minHeight: "60vh" }}>
    <span className="section-tag">LEGAL</span>
    <h1 style={{ marginBottom: "2rem" }}>Privacy Policy</h1>
    <p style={{ marginBottom: "1.5rem" }}>Last updated: August 2026</p>
    <p style={{ marginBottom: "1rem" }}>
      At The Bombay Consulting Group, we respect your privacy and are committed to protecting your personal data. This privacy policy informs you about how we look after your personal data when you visit our website and tells you about your privacy rights.
    </p>
    <p style={{ marginBottom: "1rem" }}>
      Any information collected through this website, including contact forms and site usage metrics, is stored securely and used solely for business interactions. We do not sell or distribute user information to third parties.
    </p>
  </div>
);

const Terms = () => (
  <div className="container section-padding" style={{ marginTop: "var(--header-height)", minHeight: "60vh" }}>
    <span className="section-tag">LEGAL</span>
    <h1 style={{ marginBottom: "2rem" }}>Terms & Conditions</h1>
    <p style={{ marginBottom: "1.5rem" }}>Last updated: August 2026</p>
    <p style={{ marginBottom: "1rem" }}>
      Welcome to the website of The Bombay Consulting Group (BCG). By accessing or using this website, you agree to comply with and be bound by the following terms and conditions of use.
    </p>
    <p style={{ marginBottom: "1rem" }}>
      The content of the pages of this website is for your general information and use only. It is subject to change without notice. Unauthorized use of this website may give rise to a claim for damages and/or be a criminal offense.
    </p>
  </div>
);

// ScrollToTop component to reset viewport on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/industries" element={<Industries />} />
        <Route path="/approach" element={<Approach />} />
        <Route path="/insights" element={<Insights />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <Router>
      <ScrollToTop />
      <div style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Navbar />
        <main style={{ flexGrow: 1 }}>
          <AnimatedRoutes />
        </main>
        <Footer />
      </div>
    </Router>
  );
}

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Impact from "./components/Impact"; 
import Projects from "./components/Projects";
import FreeQuote from "./components/FreeQuote";
import Clients from "./components/Clients";
import ContactUs from "./components/ContactUs";
import Footer from "./components/Footer";
// import PracticePage from "./components/PracticePage";

export default function App() {
  return (
    <Router>
      <Routes>
        {/* ✅ Main Landing Page */}
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <Hero id="home" />
              <About id="about" />
              <Services id="services" />
              <Impact />
              <Projects />
              <FreeQuote />
              <Clients />
              <ContactUs id="contact" />
              <Footer />
            </>
          }
        />

        {/* ✅ Separate Practice Page */}
        {/* <Route path="/practice" element={<PracticePage />} /> */}
      </Routes>
    </Router>
  );
}

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Detect scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Logo */}
        <div
          className={`text-2xl font-bold transition-colors duration-300 ${
            scrolled ? "text-[#70296A]" : "text-white"
          }`}
        >
          Crynex
        </div>

        {/* Desktop Menu */}
        <ul
          className={`hidden md:flex space-x-8 font-medium transition-colors duration-300 ${
            scrolled ? "text-gray-700" : "text-white"
          }`}
        >
          <li>
            <a href="#home" className="hover:text-[#FFC107]">
              Home
            </a>
          </li>
          <li>
            <a href="#about" className="hover:text-[#FFC107]">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-[#FFC107]">
              Services
            </a>
          </li>
          {/* Example: Using Link for page navigation */}
          {/* <li>
            <Link to="/practice" className="hover:text-[#70296A]">
              Practice
            </Link>
          </li> */}
          <li>
            <a href="#contact" className="hover:text-[#FFC107]">
              Contact
            </a>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className={`md:hidden transition-colors duration-300 ${
            scrolled ? "text-gray-700" : "text-white"
          }`}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
       <ul
  className={`md:hidden flex flex-col items-start space-y-4 py-6 pl-6 font-medium transition-all duration-300 ${
    scrolled ? "bg-white text-gray-700" : "bg-[#70296A] text-white"
  }`}
>
          <li>
            <a
              href="#home"
              className="hover:text-yellow-400"
              onClick={() => setIsOpen(false)} // ✅ auto close
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#about"
              className="hover:text-yellow-400"
              onClick={() => setIsOpen(false)} // ✅ auto close
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#services"
              className="hover:text-yellow-400"
              onClick={() => setIsOpen(false)} // ✅ auto close
            >
              Services
            </a>
          </li>
          {/* Example: Link with auto-close */}
          {/* <li>
            <Link
              to="/practice"
              className="hover:text-yellow-400"
              onClick={() => setIsOpen(false)}
            >
              Practice
            </Link>
          </li> */}
          <li>
            <a
              href="#contact"
              className="hover:text-yellow-400"
              onClick={() => setIsOpen(false)} // ✅ auto close
            >
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "react-router-dom"; // If you're using react-router

export default function PracticeNavbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        {/* Left Section (Logo + Menu) */}
        <div className="flex items-center space-x-15">
          {/* Logo */}
          <div className="text-2xl font-bold text-[#70296A]">Crynex</div>

          {/* Desktop Menu (shifted left) */}
          <ul className="hidden md:flex space-x-8 text-gray-800 font-medium">
            <li>
              <Link to="/" className="hover:text-[#70296A]">
                Home
              </Link>
            </li>
            <li>
              <Link to="/test-series" className="hover:text-[#70296A]">
                Test Series
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-[#70296A]">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Right Section (Login & Register) */}
        <ul className="hidden md:flex space-x-6 font-medium">
          <li>
            <Link to="/login" className="hover:text-[#70296A]">
              Login
            </Link>
          </li>
          <li>
            <Link
              to="/register"
              className="bg-[#70296A] text-white px-4 py-2 rounded-lg hover:bg-[#5a2055]"
            >
              Register
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-md py-6">
          <ul className="flex flex-col items-center space-y-4 text-gray-800 font-medium">
            <li>
              <Link
                to="/"
                className="hover:text-[#70296A]"
                onClick={() => setIsOpen(false)}
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/test-series"
                className="hover:text-[#70296A]"
                onClick={() => setIsOpen(false)}
              >
                Test Series
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="hover:text-[#70296A]"
                onClick={() => setIsOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>
          <div className="mt-6 flex flex-col items-center space-y-3">
            <Link
              to="/login"
              className="hover:text-[#70296A]"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
            <Link
              to="/register"
              className="bg-[#70296A] text-white px-4 py-2 rounded-lg hover:bg-[#5a2055]"
              onClick={() => setIsOpen(false)}
            >
              Register
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}

// src/components/Footer.jsx
import { FaYoutube, FaInstagram, FaLinkedin } from "react-icons/fa";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[rgb(112_41_99/1)] text-gray-200 py-15 ">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Column 1 - Logo & Info */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold ">Crynex</h2>
          <p>
            Delivering excellence in assessment and testing solutions with
            cutting-edge technology and reliable services.
          </p>
          <div className="space-y-3">
            <a
              href="https://goo.gl/maps/example"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 hover:underline transition"
            >
              <FaMapMarkerAlt className="text-yellow-500" /> Adarsh Nagar,
              Nabgram colony, Hooghly, West-Bengal, India, 712246
            </a>

            <a
              href="tel:+919250242736"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 hover:underline transition"
            >
              <FaPhoneAlt className="text-yellow-500" /> +91-9250242736
            </a>

            <a
              href="mailto:Crynexservice@gmail.com"
              className="flex items-center gap-2 text-gray-400 hover:text-yellow-500 hover:underline transition"
            >
              <FaEnvelope className="text-yellow-500" />{" "}
              Crynxedigitalsolutions@gmail.com
            </a>
          </div>
        </div>

        {/* Column 2 - Quick Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white border-b-2 border-yellow-500 inline-block pb-1">
            Quick Links
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="#home" className="hover:text-yellow-500 transition">
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-yellow-500 transition">
                About
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Services
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-yellow-500 transition">
                Contact
              </a>
            </li>
            <li>
              <a href="#practice" className="hover:text-yellow-500 transition">
                Practice
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 - Our Services */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white border-b-2 border-yellow-500 inline-block pb-1">
            Our Services
          </h3>
          <ul className="space-y-3">
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Online Mock Test
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Manpower Outsourcing
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Assessment Services
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Logistics & CCTV Solutions
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Test Delivery Services
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Campus Services & IT Solution
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-yellow-500 transition">
                Audits
              </a>
            </li>
          </ul>
        </div>

        {/* Column 4 - Connect With Us */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white border-b-2 border-yellow-500 inline-block pb-1">
            Connect With Us
          </h3>
          <div className="flex gap-4 mt-2">
            <a
              href="https://www.youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-3 rounded-full hover:bg-yellow-500 transition"
            >
              <FaYoutube className="text-red-600 w-5 h-5" />
            </a>
            <a
              href="https://www.instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-3 rounded-full hover:bg-yellow-500 transition"
            >
              <FaInstagram className="text-pink-600 w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-3 rounded-full hover:bg-yellow-500 transition"
            >
              <FaLinkedin className="text-blue-600 w-5 h-5" />
            </a>
          </div>
        </div>
      </div>

      {/* Horizontal line */}
      <hr className="border-gray-500 mt-12 mx-25" />

      {/* Copyright */}
      <div className="mt-6 text-center text-gray-100 text-sm">
        © 2025 Crynex Services Private Limited | CIN: U82990WB2023PTC260361 All
        Rights Reserved
      </div>
    </footer>
  );
}

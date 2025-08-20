import { FaArrowRight } from "react-icons/fa";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      className="relative py-30 text-center text-white overflow-hidden"
      id="home"
      style={{ backgroundColor: "#70296A" }}
    >
      {/* Optional gradient/blur overlay (same color, slightly transparent for depth) */}
      <div className="absolute inset-0 bg-[#70296A]/90 backdrop-blur-sm"></div>

      {/* White blur at bottom */}
      <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-white/90 via-white/30 to-transparent blur-5xl"></div>

      <div className="relative max-w-4xl mx-auto px-6">
        <h1 className="text-5xl md:text-8xl font-bold">
          Grow your business{" "}
          <span className="text-yellow-400">with us</span>
        </h1>
        <p className="mt-6 text-2xl text-gray-200">
         Welcome to Crynex digital solution
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <a
            href="#services"
            className="bg-white text-[#70296A] px-6 py-3 rounded-lg shadow hover:bg-gray-100 transition flex items-center gap-2"
          >
            Explore Our Services <FaArrowRight />
          </a>
          <a
            href="#contact"
            className="border border-white text-white px-6 py-3 rounded-lg hover:bg-white hover:text-[#70296A] transition"
          >
            Get in Touch
          </a>
        </div>
      </div>

      {/* Stats Section */}
      <div className="relative max-w-4xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 px-6">
        <div className="p-3 rounded-xl shadow-md bg-white/20 backdrop-blur-md">
          <h3 className="text-3xl font-extrabold text-white">210+</h3>
          <p className="mt-1 text-white text-lg">Tests Conducted</p>
        </div>
        <div className="p-3 rounded-xl shadow-md bg-white/20 backdrop-blur-md">
          <h3 className="text-3xl font-extrabold text-white">200+</h3>
          <p className="mt-1 text-white text-lg">Projects Done</p>
        </div>
        <div className="p-3 rounded-xl shadow-md bg-white/20 backdrop-blur-md">
          <h3 className="text-3xl font-extrabold text-white">20+</h3>
          <p className="mt-1 text-white text-lg">Happy Clients</p>
        </div>
      </div>
       {/* Animated Down Arrow */}
      <motion.a
        href="#about"
        initial={{ y: 0 }}
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 cursor-pointer"
      >
        <ChevronDown size={40} className="text-white" />
      </motion.a>
    </section>
  );
}

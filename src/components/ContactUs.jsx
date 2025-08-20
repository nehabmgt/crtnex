// src/components/ContactUs.jsx
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaPaperPlane,
} from "react-icons/fa";

export default function ContactUs() {
  return (
    <section id="contact" className="py-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center mb-12">
        <h2 className="text-4xl font-bold" style={{ color: "#70296A" }}>
          Contact Us
        </h2>
        <p className="mt-3 text-lg text-gray-600">
          Get in touch with us for any queries or support
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Left Side - Contact Info + Buttons */}
        <div className="space-y-8">
          {/* Phone */}
          <div className="bg-white shadow-md rounded-2xl p-3 hover:shadow-xl transition">
            <h3
              className="font-bold inline-flex items-center"
              style={{ color: "#70296A" }}
            >
              Phone
              <span className="ml-4 p-1 bg-white shadow-md rounded-full inline-flex items-center justify-center">
                <FaPhoneAlt className="text-yellow-600" />
              </span>
            </h3>
            <p className="text-gray-600">+91-9250242736</p>
            <a
              href="tel:+919250242736"
              className="inline-block mt-2 px-6 py-3 text-yellow-500 rounded-lg  hover:bg-yellow-100 transition"
            >
              Call Us
            </a>
          </div>

          {/* Email */}
          <div className="bg-white shadow-md rounded-2xl p-3 hover:shadow-xl transition">
            <h3
              className="font-bold inline-flex items-center"
              style={{ color: "#70296A" }}
            >
              Email
              <span className="ml-4 p-1 bg-white shadow-md rounded-full inline-flex items-center justify-center">
                <FaEnvelope className="text-yellow-600" />
              </span>
            </h3>
            <p className="text-gray-600">Crynxedigitalsolutions@gmail.com</p>
            <a
              href="mailto:Crynexservice@gmail.com"
              className="inline-block mt-2 px-6 py-3 text-yellow-500 rounded-lg  hover:bg-yellow-100 transition"
            >
              Email
            </a>
          </div>

          {/* Location */}
          <div className="bg-white shadow-md rounded-2xl p-3 hover:shadow-xl transition">
            <h3
              className="font-bold inline-flex items-center"
              style={{ color: "#70296A" }}
            >
              Location
              <span className="ml-4 p-1 bg-white shadow-md rounded-full inline-flex items-center justify-center">
                <FaMapMarkerAlt className="text-yellow-600" />
              </span>
            </h3>
            <p className="text-gray-600">
              Adarsh Nagar, Nabgram Colony, Hooghly, West Bengal, India, 712246
            </p>
            <a
              href="https://www.google.com/maps?q=Adarsh+Nagar,+Nabgram+Colony,+Hooghly,+West+Bengal,+India"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mt-2 px-6 py-3 text-yellow-500 rounded-lg  hover:bg-yellow-100 transition"
            >
              Get Directions
            </a>
          </div>
        </div>

        {/* Right Side - Contact Form */}
        <div className="bg-white shadow-md rounded-2xl p-8 relative">
          <span className="absolute left-0 top-0 bottom-0 w-2 bg-yellow-400 rounded-l-lg"></span>

          <h3
            className="text-2xl font-bold inline-flex items-center mb-6"
            style={{ color: "#70296A" }}
          >
            Send us a Message
          </h3>
          <form className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
            <input
              type="email"
              placeholder="Email"
              className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <textarea
              placeholder="Your message"
              rows="4"
              className="border border-gray-300 rounded-lg p-3 w-full focus:outline-none focus:ring-2 focus:ring-purple-500"
            ></textarea>
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2"
              style={{ backgroundColor: "#70296A", color: "#ffffff" }}
            >
              Send Message <FaPaperPlane />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

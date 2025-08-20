import { useState, useRef, useEffect } from "react";
import { FaInbox, FaPhoneAlt } from "react-icons/fa";

export default function FreeQuote() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const formRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" }); // remove error on change
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.name) newErrors.name = "Please fill your name";
    if (!formData.email) newErrors.email = "Please fill your email";
    if (!formData.service) newErrors.service = "Please select a service";
    if (!formData.message) newErrors.message = "Please fill your message";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    alert("Form submitted successfully!");
    setFormData({ name: "", email: "", service: "", message: "" });
  };

  // Hide errors when clicking outside the form
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (formRef.current && !formRef.current.contains(event.target)) {
        setErrors({});
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <section id="free-quote" className="py-15 bg-yellow-500">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-4xl font-bold text-gray-100">Request a Free Quote.</h2>
          <h3 className="mt-2 text-3xl font-semibold text-purple-900">Let's Talk.</h3>
          <p className="mt-4 text-gray-600 leading-relaxed">
            We're ready to discuss your project requirements and provide a tailored solution
            that meets your specific needs. Get in touch today for a no-obligation consultation.
          </p>

          <div className="mt-6 flex flex-col sm:flex-row gap-4">
            <a
              href="#contact"
              className="flex items-center gap-2 px-6 py-3 rounded-xl shadow-md bg-white text-yellow-500 hover:bg-yellow-50 transition"
            >
              <FaInbox /> Contact Now
            </a>
            <a
              href="tel:+911234567890"
              className="flex items-center gap-2 px-6 py-3 rounded-xl shadow-md bg-yellow-500 text-white border border-white hover:bg-yellow-600 transition"
            >
              <FaPhoneAlt /> Call Us
            </a>
          </div>
        </div>

        {/* Right Form */}
        <div ref={formRef} className="bg-white shadow-lg rounded-2xl p-8">
          <h3
            className="text-2xl font-bold inline-flex items-center mb-6"
            style={{ color: "#70296A" }}
          >
            Get Your Free Quote
          </h3>
          <form className="space-y-4" onSubmit={handleSubmit}>
            {/* Name */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 ${
                  errors.name ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-purple-500"
                }`}
              />
              {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                name="email"
                placeholder="Your email"
                value={formData.email}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 ${
                  errors.email ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-purple-500"
                }`}
              />
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            {/* Service */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Service Interested In</label>
              <select
                name="service"
                value={formData.service}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 ${
                  errors.service ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-purple-500"
                }`}
              >
                <option value="">Select a service</option>
                <option>Web Development</option>
                <option>Mobile App Development</option>
                <option>UI/UX Design</option>
                <option>Cloud Solutions</option>
                <option>Other</option>
              </select>
              {errors.service && <p className="text-red-500 text-sm mt-1">{errors.service}</p>}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium text-gray-700">Message</label>
              <textarea
                name="message"
                rows="4"
                placeholder="Tell us about your project"
                value={formData.message}
                onChange={handleChange}
                className={`mt-1 w-full rounded-lg border px-4 py-3 focus:outline-none focus:ring-2 ${
                  errors.message ? "border-red-500 focus:ring-red-500" : "border-gray-300 focus:ring-purple-500"
                }`}
              ></textarea>
              {errors.message && <p className="text-red-500 text-sm mt-1">{errors.message}</p>}
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full px-6 py-3 rounded-lg hover:opacity-90 transition flex items-center justify-center gap-2"
              style={{ backgroundColor: "#70296A", color: "#ffffff" }}
            >
              Submit Request
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

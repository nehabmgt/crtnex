// src/components/Services.jsx
import { useState } from "react";
import { 
  FaClipboardList, 
  FaUsers, 
  FaCheckCircle, 
  FaBuilding, 
  FaRegLightbulb, 
  FaLaptopCode, 
  FaSearch 
} from "react-icons/fa";

const services = [
  {
    title: "MANPOWER OUTSOURCING",
    description:
      "We offer comprehensive mock test services designed to help candidates prepare effectively for their exams. Our platform provides realistic testing environments, detailed performance analytics to enhance learning outcomes.",
    link: "https://your-link-for-mock-test.com",
    icon: FaClipboardList,
  },
  {
    title: "AUDITING SERVICES",
    description:
      "Our expert team specializes in providing top-tier manpower outsourcing solutions tailored to your specific requirements.",
    icon: FaUsers,
  },
  {
    title: "EXAM VENUE & LOGESTICS SOLUTIONS",
    description:
      "Offline examination services that provide end-to-end solutions for conducting exams in a secure, efficient, and error-free manner.",
    icon: FaCheckCircle,
  },
  {
    title: "CAMPUS SERVICES AND IT SOLUTIONS",
    description:
      "The services offered include venue selection, logistics management, vendor management, and event coordination.",
    icon: FaBuilding,
  },
  {
    title: "TEST DELIVERYSERVICE",
    description:
      "Streamline your recruitment process with our state-of-the-art test delivery service. We offer end-to-end solutions that encompass test creation, administration, and result management.",
    icon: FaRegLightbulb,
  },
  {
    title: "ASSESMENT SERVICES",
    description:
      "We provide innovative Campus Services and IT Solutions, offering network management, software development, and support to enhance operational efficiency and connectivity.",
    icon: FaLaptopCode,
  },
  // {
  //   title: "Audits",
  //   description:
  //     "Our audit services ensure accuracy, regulatory compliance, and operational efficiency. We provide detailed assessments, identify risks, and offer actionable insights to help businesses improve performance and make informed decisions.",
  //   icon: FaSearch,
  // },
];

export default function Services() {
  const [expanded, setExpanded] = useState(null);

  return (
    <section id="services" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2
          className="text-4xl font-bold inline-flex items-center justify-center"
          style={{ color: "#70296A" }}
        >
          Our Services
        </h2>
        <p className="mt-3 text-gray-600">
          Comprehensive solutions tailored to your business needs
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white shadow-lg rounded-2xl p-6 text-left"
              >
                <h3
                  className="text-xl font-bold text-gray-800 flex items-center gap-2"
                  style={{ color: "#70296A" }}
                >
                  <Icon className="text-yellow-500" />
                  {service.title}
                </h3>

                <p
                  className={`text-gray-600 mt-3 ${
                    expanded === index ? "" : "line-clamp-2"
                  }`}
                >
                  {service.description}
                </p>

                {/* {index === 0 ? (
                  <a
                    href={service.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 inline-block text-yellow-600 font-medium hover:underline flex items-center gap-1"
                  >
                    Read more <span className="text-yellow-600">→</span>
                  </a>
                ) : ( */}
                  <button
                    onClick={() =>
                      setExpanded(expanded === index ? null : index)
                    }
                    className="mt-3 text-yellow-600 font-medium hover:underline flex items-center gap-1"
                  >
                    {expanded === index ? "Show less" : "Read more"}{" "}
                    <span className="text-yellow-600">→</span>
                  </button>
                {/* // )} */}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

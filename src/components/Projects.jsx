// src/components/Projects.jsx
export default function Projects() {
  const projects = [
    "Bandhan Bank Corporate Program",
    "DRDO Recruitment Drive",
    "IIBF Logistics Solution",
    "L&T Technology Security Audit",
    "OSSSC National Testing",
    "Tata Consumer IT Upgrade",
    "AIMA Assessment Services",
    "Xiaomi Logistics Coordination",
    "OYO Recruitment Program",
    "VIT Campus IT Solutions",
  ];

  return (
    <section id="projects" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2
  className="text-4xl font-bold inline-flex items-center"
  style={{ color: "#70296A" }}
>Our Projects</h2>
        <p className="mt-3 text-lg text-gray-600">
          Project Delivered With Excellence
        </p>

        {/* Continuous One-way Slide */}
        <div className="relative mt-12 w-full overflow-hidden">
          <div className="flex animate-marquee gap-6">
            {[...projects, ...projects].map((project, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 min-w-[250px] h-40 flex items-center justify-center text-center hover:shadow-lg transition"
              >
                <p className="text-lg font-semibold text-gray-700">{project}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom keyframes */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);   /* start from current position */
          }
          100% {
            transform: translateX(-50%); /* move half width left (since array is doubled) */
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content; 
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
}

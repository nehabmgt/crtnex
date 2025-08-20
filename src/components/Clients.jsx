// src/components/Clients.jsx
export default function Clients() {
  const clients = [
    "DS Solution Integration",
    "LSPL Network Solutions",
    "Nxtera Tech Development",
    "OkayGo App Deployment",
    "Vensysco Surveillance Systems",
    "Sabartechs Workforce Analytics",
    "DS Solution Integration",
    "LSPL Network Solutions",
    "Nxtera Tech Development",
  ];

  return (
    <section id="clients" className="py-20 bg-gray-50 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6 text-center">
        {/* Section Heading */}
        <h2 className="text-4xl font-bold" style={{ color: '#70296A' }}>Our Clients</h2>
        <p className="mt-3 text-lg text-gray-600">
          Valued Clients & Strategic Partners
        </p>

        {/* Continuous One-way Slide */}
        <div className="relative mt-12 w-full overflow-hidden">
          <div className="flex animate-marquee gap-6">
            {[...clients, ...clients].map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-md p-6 min-w-[250px] h-40 flex items-center justify-center text-center hover:shadow-lg transition"
              >
                <p className="text-lg font-semibold text-gray-700">{client}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Custom keyframes */}
      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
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

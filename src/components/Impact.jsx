// src/components/Impact.jsx
import { FaClipboardCheck, FaProjectDiagram, FaUsers } from "react-icons/fa";

export default function Impact() {
  return (
    <section
      id="impact"
      className="relative bg-cover bg-center bg-no-repeat py-25"
      style={{
        backgroundImage:
          "linear-gradient(rgba(112,41,106,0.9), rgba(112,41,106,0.9)), url('/images/impact.jpg')",
          backgroundAttachment: "fixed", // ✅ Parallax effect
      }}
    >
      <div className="relative max-w-6xl mx-auto px-6 text-center text-white">
        <h2 className="text-4xl font-bold">OUR IMPACT</h2>
        <p className="mt-3 text-lg text-gray-200">
          A glimpse at our achievements and the trust our clients place in us
        </p>

        {/* Stats */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 md:grid-cols-3">
          <div className="rounded-xl py-6 px-4 shadow-md flex flex-col items-center">
            <FaClipboardCheck className="text-4xl text-white mb-3" />
            <p className="text-xl font-semibold">Delivering Flawless Exam Experiences Across the Nation</p>
          </div>
          <div className="rounded-xl py-6 px-4 shadow-md flex flex-col items-center">
            <FaProjectDiagram className="text-4xl text-white mb-3" />
            <p className="text-xl font-semibold"> Trusted by Premier Institutions and Top-Tier Organizations</p>
          </div>
          <div className="rounded-xl py-6 px-4 shadow-md flex flex-col items-center">
            <FaUsers className="text-4xl text-white mb-3" />
            <p className="text-xl font-semibold">Safeguards for Fair and Transparent Assessments</p>
          </div>
        </div>
      </div>
    </section>
  );
}

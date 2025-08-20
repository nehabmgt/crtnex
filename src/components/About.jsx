import { CheckCircle, Clock, Settings } from "lucide-react"; // install lucide-react if not already

export default function About() {
  return (
    <section id="about" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section Title + Subtitle */}
        <div className="text-center mb-12">
          <h2
            className="text-4xl md:text-4xl font-bold mb-3"
            style={{ color: "#70296A" }}
          >
            About Us
          </h2>
          <p className="text-2xl text-gray-600">Defining Our Corporate Story</p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Side Image with Badge */}
          <div className="relative">
            <img
              src="/images/about.jpg"
              alt="Crynex Team"
              className="rounded-xl shadow-lg"
            />
            <div className="absolute -bottom-4 -right-4 bg-yellow-600 text-white px-5 py-4 rounded-lg shadow-lg">
              <span className="text-xl font-bold">2+ Years</span>
              <div className="text-sm">of Excellence</div>
            </div>
          </div>

          {/* Right Side Content */}
          <div>
            <h3
              className="text-3xl font-bold mb-4"
              style={{ color: "#70296A" }}
            >
              Welcome to Crynex Digital Solution – Empowering the Future of
              Examinations.
            </h3>

            <p className="text-1xl text-gray-600 mb-6">
              Founded on <span className="font-semibold"> June 13, 2025, </span>
              , rynex Digital Solution stands at the forefront of India’s
              <span className="font-semibold"> testing</span> and
              <span className="font-semibold"> assessment landscape.</span> We
              are not just a service provider — we are partners in progress for
              educational institutions, corporate organizations, and government
              agencies.
            </p>

            <p className="text-1xl text-gray-600 mb-8">
              Our core expertise lies in delivering end-to-end examination
              solutions — from test design to execution. Whether it’s online or
              offline assessments, venue management, manpower outsourcing, or
              auditing, we ensure a seamless, secure, and scalable experience
              every step of the way. What sets us apart is our commitment to
              technology-driven innovation. By integrating smart systems and
              intelligent workflows, we help organizations conduct high-stakes
              exams with integrity, precision, and reliability.
            </p>

            <p className="text-1xl text-gray-600 mb-8">
              At Crynex, we don’t just manage exams — we build trust, enhance
              performance, and create level playing fields for every candidate.
              Let us help you redefine what’s possible in the world of
              assessments.
            </p>

            {/* Features Grid (2 in first row, 1 in second row) */}
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="flex items-center bg-white shadow-md p-4 rounded-lg">
                <CheckCircle className="w-6 h-6 text-yellow-600 mr-3" />
                <span className="font-medium">
                  Online and Offline Assesment
                </span>
              </div>
              <div className="flex items-center bg-white shadow-md p-4 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600 mr-3" />
                <span className="font-medium">Quality Assurance</span>
              </div>
              
              <div className="flex items-center bg-white shadow-md p-4 rounded-lg ">
                <Settings className="w-6 h-6 text-yellow-600 mr-3" />
                <span className="font-medium">Security</span>
              </div>

              <div className="flex items-center bg-white shadow-md p-4 rounded-lg">
                <Settings className="w-6 h-6 text-yellow-600 mr-3" />
                <span className="font-medium">Relations</span>
              </div>
            </div>

            {/* Button */}
            <a
              href="#services"
              className="text-white px-6 py-3 rounded-lg shadow hover:opacity-90 transition"
              style={{ backgroundColor: "#70296A" }}
            >
              Explore Our Services
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

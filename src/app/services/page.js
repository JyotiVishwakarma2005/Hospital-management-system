import {
  FaHeartbeat,
  FaBrain,
  FaBone,
  FaBaby,
  FaTooth,
  FaEye,
  FaStethoscope,
  FaAmbulance,
} from "react-icons/fa";

const services = [
  {
    id: 1,
    title: "Cardiology",
    description:
      "Comprehensive heart care with advanced diagnostics, treatment, and preventive care.",
    icon: <FaHeartbeat className="text-red-500 text-5xl" />,
  },
  {
    id: 2,
    title: "Neurology",
    description:
      "Expert care for brain, spine, and nervous system disorders using modern techniques.",
    icon: <FaBrain className="text-blue-600 text-5xl" />,
  },
  {
    id: 3,
    title: "Orthopedics",
    description:
      "Specialized treatment for bones, joints, fractures, arthritis, and sports injuries.",
    icon: <FaBone className="text-orange-500 text-5xl" />,
  },
  {
    id: 4,
    title: "Pediatrics",
    description:
      "Dedicated healthcare services for infants, children, and adolescents.",
    icon: <FaBaby className="text-pink-500 text-5xl" />,
  },
  {
    id: 5,
    title: "Dental Care",
    description:
      "Complete dental services including cleaning, implants, cosmetic dentistry, and surgery.",
    icon: <FaTooth className="text-cyan-500 text-5xl" />,
  },
  {
    id: 6,
    title: "Ophthalmology",
    description:
      "Advanced eye care services including vision testing, cataract surgery, and LASIK.",
    icon: <FaEye className="text-purple-500 text-5xl" />,
  },
  {
    id: 7,
    title: "General Medicine",
    description:
      "Diagnosis and treatment for common illnesses with personalized healthcare.",
    icon: <FaStethoscope className="text-green-600 text-5xl" />,
  },
  {
    id: 8,
    title: "Emergency Care",
    description:
      "24×7 emergency services with rapid response and experienced medical professionals.",
    icon: <FaAmbulance className="text-red-600 text-5xl" />,
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-slate-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-slate-800">
            Our Medical Services
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            We provide comprehensive healthcare services with advanced
            technology, experienced specialists, and compassionate patient
            care.
          </p>
        </div>

        {/* Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 p-7 text-center border border-gray-100 hover:-translate-y-2"
            >
              <div className="flex justify-center mb-5">
                {service.icon}
              </div>

              <h2 className="text-2xl font-bold text-slate-800 mb-3">
                {service.title}
              </h2>

              <p className="text-gray-600 leading-7 text-sm">
                {service.description}
              </p>

              <button className="mt-6 bg-blue-700 hover:bg-blue-800 text-white px-6 py-2 rounded-lg transition">
                Learn More
              </button>
            </div>
          ))}

        </div>

        {/* Emergency Section */}

        <div className="mt-20 bg-blue-700 rounded-3xl text-white p-10 flex flex-col lg:flex-row justify-between items-center">

          <div>
            <h2 className="text-3xl font-bold">
              Need Immediate Medical Assistance?
            </h2>

            <p className="mt-3 text-blue-100 max-w-2xl">
              Our emergency department is available 24 hours a day with
              experienced doctors and modern medical equipment to provide
              immediate care.
            </p>
          </div>

          <button className="mt-6 lg:mt-0 bg-white text-blue-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
            Contact Emergency
          </button>

        </div>

      </div>
    </main>
  );
}
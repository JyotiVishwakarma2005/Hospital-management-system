import Image from "next/image";
import { FaStar } from "react-icons/fa";

const doctors = [
  {
    name: "Dr. Ananya Rao",
    role: "Cardiologist",
    image: "/doctor1.jpg",
    experience: "12 Years"
  },
  {
    name: "Dr. Rohan Mehta",
    role: "Neurologist",
    image: "/doctor2.jpg",
    experience: "10 Years"
  },
  {
    name: "Dr. Priya Sharma",
    role: "Pediatrician",
    image: "/doctor3.jpg",
    experience: "8 Years"
  }
];

export default function MedicalTeam() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-14">
          <span className="text-blue-600 font-semibold tracking-wider uppercase">
            Our Experts
          </span>
          <h2 className="text-5xl font-bold text-slate-800 mt-3">
            Meet Our Medical Team
          </h2>
          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Experienced specialists committed to providing exceptional healthcare and personalized treatment for every patient.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {doctors.map((doctor, index) => (
            <div
              key={index}
              className="group bg-slate-50 rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={doctor.image}
                  width={400}
                  height={400}
                  alt={doctor.name}
                  className="w-full h-80 object-cover group-hover:scale-105 transition duration-500"
                />

                <div className="absolute top-4 right-4 bg-white/90 px-3 py-1 rounded-full text-sm font-medium text-blue-700">
                  {doctor.experience}
                </div>
              </div>

              <div className="p-6 text-center">
                <h3 className="text-2xl font-bold text-slate-800">
                  {doctor.name}
                </h3>
                <p className="text-blue-600 font-medium mt-1">
                  {doctor.role}
                </p>

                <div className="flex justify-center gap-1 mt-4 text-yellow-400">
                  <FaStar /> <FaStar /> <FaStar /> <FaStar /> <FaStar />
                </div>

                <button className="mt-6 w-full bg-blue-700 text-white py-3 rounded-xl hover:bg-blue-800 transition">
                  View Profile
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
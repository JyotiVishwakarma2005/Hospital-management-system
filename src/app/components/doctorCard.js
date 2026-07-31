import Image from "next/image";
import Link from "next/link";
import {
  FaUserMd,
  FaGraduationCap,
  FaBriefcaseMedical,
} from "react-icons/fa";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100">

      {/* Doctor Image */}
      <div className="relative">
        <Image
  src="/doctors/doctors.png"
  alt="Doctor"
  width={400}
  height={400}
  className="w-full h-44 object-cover rounded-t-2xl"
/>

        <span
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold text-white ${
            doctor.available === "Available"
              ? "bg-green-500"
              : "bg-red-500"
          }`}
        >
          {doctor.available}
        </span>
      </div>

      {/* Doctor Details */}
      <div className="p-5">

        <h2 className="text-xl font-bold text-slate-800">
          {doctor.name}
        </h2>

        <p className="flex items-center gap-2 text-blue-700 font-medium mt-2">
          <FaUserMd />
          {doctor.specialization}
        </p>

        <div className="mt-4 space-y-2 text-gray-600 text-sm">

          <p className="flex items-center gap-2">
            <FaGraduationCap className="text-blue-600" />
            {doctor.qualification}
          </p>

          <p className="flex items-center gap-2">
            <FaBriefcaseMedical className="text-blue-600" />
            {doctor.experience} Experience
          </p>

        </div>

        <Link
          href="/appointments"
          className="block mt-5 text-center bg-blue-700 hover:bg-blue-800 text-white py-2.5 rounded-lg font-medium transition"
        >
          Book Appointment
        </Link>

      </div>
    </div>
  );
};

export default DoctorCard;
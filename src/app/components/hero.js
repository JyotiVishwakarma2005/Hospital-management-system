import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight,
  FaHeartbeat,
  FaShieldAlt,
  FaUserMd,
} from "react-icons/fa";
import { MdMedicalServices } from "react-icons/md";

const Hero = () => {
  return (
    <section className="bg-gradient-to-br from-blue-50 via-white to-sky-100">
      <div className="max-w-7xl mx-auto px-8 py-12">
        <div className="grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">

          {/* Left Section */}

          <div>

            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-semibold">
              Trusted Healthcare Since 2015
            </span>

            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-800 leading-tight mt-5">
              Your Health,
              <br />
              <span className="text-blue-700">
                Our Priority.
              </span>
            </h1>

            <p className="text-gray-600 text-base leading-7 mt-5 max-w-lg">
              Experience compassionate healthcare with expert doctors,
              advanced technology, and personalized treatment designed
              for every patient.
            </p>

            {/* Features */}

            <div className="grid grid-cols-2 gap-4 mt-8">

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow">
                <FaHeartbeat className="text-red-500 text-xl" />
                <span className="text-sm font-medium">
                  24/7 Emergency
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow">
                <FaUserMd className="text-blue-600 text-xl" />
                <span className="text-sm font-medium">
                  Expert Doctors
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow">
                <MdMedicalServices className="text-cyan-600 text-xl" />
                <span className="text-sm font-medium">
                  Modern Equipment
                </span>
              </div>

              <div className="flex items-center gap-3 bg-white p-3 rounded-xl shadow">
                <FaShieldAlt className="text-green-600 text-xl" />
                <span className="text-sm font-medium">
                  Secure Records
                </span>
              </div>

            </div>

            {/* Buttons */}

            <div className="flex gap-4 mt-8">

              <Link
                href="/appointments"
                className="bg-blue-700 hover:bg-blue-800 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition"
              >
                Book Now
                <FaArrowRight />
              </Link>

              <Link
                href="/services"
                className="border-2 border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white px-6 py-3 rounded-lg transition"
              >
                Our Services
              </Link>

            </div>

          </div>

          {/* Right Section */}

          <div className="relative flex justify-center">

            {/* Background Circle */}

            <div className="absolute w-72 h-72 bg-blue-200 rounded-full blur-3xl opacity-40"></div>

            <Image
              src="/doctor.jpg"
              width={420}
              height={420}
              alt="Doctor"
              className="relative object-contain"
            />

            {/* Floating Card 1 */}

            <div className="absolute top-6 -left-2 bg-white rounded-xl shadow-lg p-3">

              <h2 className="text-xl font-bold text-blue-700">
                12K+
              </h2>

              <p className="text-xs text-gray-500">
                Happy Patients
              </p>

            </div>

            {/* Floating Card 2 */}

            <div className="absolute bottom-8 -right-2 bg-white rounded-xl shadow-lg p-3">

              <h2 className="text-xl font-bold text-green-600">
                120+
              </h2>

              <p className="text-xs text-gray-500">
                Specialists
              </p>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
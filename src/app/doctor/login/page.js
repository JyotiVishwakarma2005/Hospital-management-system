"use client";

import Link from "next/link";
import {
  FaUserMd,
  FaEnvelope,
  FaLock,
  FaHeartbeat,
} from "react-icons/fa";

export default function DoctorLogin() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center px-6 py-10">

      <div className="w-full max-w-6xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left Side */}

        <div className="hidden lg:flex flex-col justify-center bg-gradient-to-br from-blue-700 to-sky-500 text-white p-12">

          <div className="flex items-center gap-4">
            <div className="bg-white/20 p-4 rounded-2xl">
              <FaHeartbeat className="text-4xl" />
            </div>

            <div>
              <h1 className="text-4xl font-bold">
                VitalNest
              </h1>

              <p className="text-blue-100">
                Doctor Portal
              </p>
            </div>
          </div>

          <h2 className="text-4xl font-bold mt-16 leading-tight">
            Welcome Back,
            <br />
            Doctor 👨‍⚕️
          </h2>

          <p className="mt-6 text-blue-100 leading-8">
            Access your appointments, patient records,
            prescriptions and dashboard securely from one place.
          </p>

          <div className="mt-12 space-y-5">

            <div className="flex items-center gap-4">
              ✅ Manage Today's Appointments
            </div>

            <div className="flex items-center gap-4">
              ✅ View Patient History
            </div>

            <div className="flex items-center gap-4">
              ✅ Write Prescriptions
            </div>

            <div className="flex items-center gap-4">
              ✅ Update Availability
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="p-10 md:p-14">

          <div className="text-center lg:text-left">

            <div className="lg:hidden flex justify-center mb-6">
              <div className="bg-blue-700 p-4 rounded-full">
                <FaUserMd className="text-white text-4xl" />
              </div>
            </div>

            <h2 className="text-4xl font-bold text-slate-800">
              Doctor Login
            </h2>

            <p className="text-gray-500 mt-3">
              Sign in to continue to your dashboard.
            </p>

          </div>

          <form className="mt-10 space-y-6">

            <div>

              <label className="font-medium text-slate-700">
                Email Address
              </label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <FaEnvelope className="text-gray-400" />

                <input
                  type="email"
                  placeholder="doctor@example.com"
                  className="w-full p-4 outline-none"
                />

              </div>

            </div>

            <div>

              <label className="font-medium text-slate-700">
                Password
              </label>

              <div className="flex items-center border rounded-xl mt-2 px-4">

                <FaLock className="text-gray-400" />

                <input
                  type="password"
                  placeholder="********"
                  className="w-full p-4 outline-none"
                />

              </div>

            </div>

            <div className="flex items-center justify-between text-sm">

              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Remember Me
              </label>

              <button
                type="button"
                className="text-blue-700 hover:underline"
              >
                Forgot Password?
              </button>

            </div>

            <button
              className="w-full bg-blue-700 hover:bg-blue-800 transition text-white py-4 rounded-xl font-semibold text-lg"
            >
              Login
            </button>

          </form>

          <p className="text-center mt-8 text-gray-600">

            Don't have an account?

            <Link
              href="/doctor/register"
              className="text-blue-700 font-semibold ml-2 hover:underline"
            >
              Register
            </Link>

          </p>

          <div className="mt-10 text-center">

            <Link
              href="/"
              className="text-gray-500 hover:text-blue-700 transition"
            >
              ← Back to Patient Website
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}
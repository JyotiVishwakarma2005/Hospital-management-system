"use client";

import Link from "next/link";
import {
  FaHeartbeat,
  FaTachometerAlt,
  FaCalendarAlt,
  FaUserInjured,
  FaFilePrescription,
  FaUserMd,
  FaCog,
  FaSignOutAlt,
} from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="w-72 min-h-screen bg-blue-900 text-white flex flex-col shadow-xl">

      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-6 border-b border-blue-800">
        <div className="bg-white p-3 rounded-xl">
          <FaHeartbeat className="text-blue-700 text-2xl" />
        </div>

        <div>
          <h1 className="text-2xl font-bold">VitalNest</h1>
          <p className="text-blue-200 text-sm">Doctor Portal</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 mt-6">

        <Link
          href="/doctor/dashboard"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaTachometerAlt />
          Dashboard
        </Link>

        <Link
          href="/doctor/appointments"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaCalendarAlt />
          Appointments
        </Link>

        <Link
          href="/doctor/patients"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaUserInjured />
          Patients
        </Link>

        <Link
          href="/doctor/prescriptions"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaFilePrescription />
          Prescriptions
        </Link>

        <Link
          href="/doctor/profile"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaUserMd />
          My Profile
        </Link>

        <Link
          href="/doctor/settings"
          className="flex items-center gap-4 px-6 py-4 hover:bg-blue-800 transition"
        >
          <FaCog />
          Settings
        </Link>

      </nav>

      {/* Logout */}
      <div className="border-t border-blue-800 p-6">
        <button className="flex items-center gap-3 w-full bg-red-500 hover:bg-red-600 transition px-4 py-3 rounded-lg">
          <FaSignOutAlt />
          Logout
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FaHeartbeat,
  FaUserMd,
  FaUser,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-5 md:px-8 py-4">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-blue-700 to-sky-500 p-3 rounded-xl shadow-md">
            <FaHeartbeat className="text-white text-xl md:text-2xl" />
          </div>

          <div>
            <h1 className="text-xl md:text-2xl font-bold text-slate-800">
              VitalNest
            </h1>
            <p className="text-xs text-slate-500">
              Hospital & Healthcare
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden lg:flex items-center gap-8 text-slate-700 font-medium">

          <li>
            <Link href="/" className="hover:text-blue-700 transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/doctors" className="hover:text-blue-700 transition">
              Doctors
            </Link>
          </li>

          <li>
            <Link
              href="/appointments"
              className="hover:text-blue-700 transition"
            >
              Appointments
            </Link>
          </li>

          <li>
            <Link href="/services" className="hover:text-blue-700 transition">
              Services
            </Link>
          </li>

          <li>
            <Link href="/contact" className="hover:text-blue-700 transition">
              Contact
            </Link>
          </li>

        </ul>

        {/* Desktop Buttons */}
        <div className="hidden lg:flex items-center gap-3">

          <Link
            href="/doctor/login"
            className="flex items-center gap-2 border border-blue-700 text-blue-700 px-4 py-2 rounded-lg hover:bg-blue-700 hover:text-white transition"
          >
            <FaUserMd />
            Doctor Portal
          </Link>

          <Link
            href="/login"
            className="flex items-center gap-2 bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 transition"
          >
            <FaUser />
            Patient Login
          </Link>

        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden text-2xl text-slate-700"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>

      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">

          <ul className="flex flex-col text-slate-700 font-medium">

            <li>
              <Link
                href="/"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hover:bg-blue-50"
              >
                Home
              </Link>
            </li>

            <li>
              <Link
                href="/doctors"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hover:bg-blue-50"
              >
                Doctors
              </Link>
            </li>

            <li>
              <Link
                href="/appointments"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hover:bg-blue-50"
              >
                Appointments
              </Link>
            </li>

            <li>
              <Link
                href="/services"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hover:bg-blue-50"
              >
                Services
              </Link>
            </li>

            <li>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="block px-6 py-4 hover:bg-blue-50"
              >
                Contact
              </Link>
            </li>

          </ul>

          <div className="flex flex-col gap-3 p-5">

            <Link
              href="doctor/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 border border-blue-700 text-blue-700 py-3 rounded-lg hover:bg-blue-700 hover:text-white transition"
            >
              <FaUserMd />
              Doctor Portal
            </Link>

            <Link
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 transition"
            >
              <FaUser />
              Patient Login
            </Link>

          </div>

        </div>
      )}
    </header>
  );
};

export default Navbar;
import Link from "next/link";
import {
  FaHeartbeat,
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-8 py-14 grid md:grid-cols-4 gap-10">

        {/* Logo */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-blue-600 p-3 rounded-xl">
              <FaHeartbeat className="text-white text-xl" />
            </div>

            <div>
              <h2 className="text-2xl font-bold text-white">
                VitalNest
              </h2>
              <p className="text-sm text-gray-400">
                Advanced Healthcare
              </p>
            </div>
          </div>

          <p className="leading-7">
            Delivering compassionate healthcare with modern
            technology and experienced specialists.
          </p>
        </div>

        {/* Quick Links */}

        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Quick Links
          </h3>

          <ul className="space-y-3">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/doctors">Doctors</Link></li>
            <li><Link href="/services">Services</Link></li>
            <li><Link href="/appointments">Appointments</Link></li>
          </ul>
        </div>

        {/* Contact */}

        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Contact
          </h3>

          <div className="space-y-4">

            <div className="flex gap-3 items-center">
              <FaPhoneAlt />
              +91 98765 43210
            </div>

            <div className="flex gap-3 items-center">
              <FaEnvelope />
              info@vitalnest.com
            </div>

            <div className="flex gap-3 items-center">
              <FaMapMarkerAlt />
              Mumbai, Maharashtra
            </div>

          </div>
        </div>

        {/* Social */}

        <div>
          <h3 className="text-white font-semibold text-lg mb-4">
            Follow Us
          </h3>

          <div className="flex gap-4">

            <a
              href="#"
              className="bg-blue-600 p-3 rounded-full hover:bg-blue-700 transition"
            >
              <FaFacebookF />
            </a>

            <a
              href="#"
              className="bg-pink-600 p-3 rounded-full hover:bg-pink-700 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="#"
              className="bg-sky-600 p-3 rounded-full hover:bg-sky-700 transition"
            >
              <FaLinkedinIn />
            </a>

          </div>
        </div>

      </div>

      <div className="border-t border-slate-700 text-center py-5 text-sm">
        © {new Date().getFullYear()} VitalNest Hospital. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
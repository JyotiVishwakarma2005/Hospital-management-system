import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaHospital,
  FaAmbulance,
} from "react-icons/fa";

export default function ContactPage() {
  return (
    <main className="bg-slate-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-14">
          <h1 className="text-5xl font-bold text-slate-800">
            Contact Us
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto text-lg">
            Have questions or need medical assistance? Our team is here to
            help you. Reach out to us anytime.
          </p>
        </div>

        {/* Contact Cards */}

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <FaPhoneAlt className="text-4xl text-blue-700 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-2">Call Us</h3>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <FaEnvelope className="text-4xl text-blue-700 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-2">Email</h3>
            <p className="text-gray-600">
              support@vitalnest.com
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <FaMapMarkerAlt className="text-4xl text-blue-700 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-2">Address</h3>
            <p className="text-gray-600">
              Mumbai, Maharashtra, India
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition">
            <FaClock className="text-4xl text-blue-700 mx-auto mb-4" />
            <h3 className="font-bold text-xl mb-2">
              Working Hours
            </h3>
            <p className="text-gray-600">
              Mon - Sun <br />
              8:00 AM - 9:00 PM
            </p>
          </div>

        </div>

        {/* Contact Form + Hospital Info */}

        <div className="grid lg:grid-cols-2 gap-10">

          {/* Contact Form */}

          <div className="bg-white rounded-3xl shadow-md p-8">

            <h2 className="text-3xl font-bold text-slate-800 mb-6">
              Send Us a Enquiry
            </h2>

            <form className="space-y-5">

              <input
                type="text"
                placeholder="Full Name"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <input
                type="email"
                placeholder="Email Address"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              />

              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-blue-600"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-blue-700 hover:bg-blue-800 text-white py-3 rounded-lg font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

          {/* Hospital Information */}

          <div className="space-y-6">

            <div className="bg-white rounded-3xl shadow-md p-8">

              <div className="flex items-center gap-4 mb-5">
                <FaHospital className="text-5xl text-blue-700" />

                <div>
                  <h2 className="text-3xl font-bold">
                    VitalNest Hospital
                  </h2>

                  <p className="text-gray-500">
                    Compassion • Care • Excellence
                  </p>
                </div>
              </div>

              <p className="text-gray-600 leading-7">
                VitalNest Hospital is dedicated to providing world-class
                healthcare with experienced doctors, modern technology,
                and patient-centered treatment. We offer comprehensive
                medical services to ensure the well-being of every
                patient.
              </p>

            </div>

            {/* Emergency */}

            <div className="bg-red-600 rounded-3xl text-white p-8">

              <div className="flex items-center gap-4 mb-4">
                <FaAmbulance className="text-5xl" />

                <div>
                  <h2 className="text-3xl font-bold">
                    Emergency Services
                  </h2>

                  <p>Available 24 Hours</p>
                </div>
              </div>

              <p className="mb-5">
                For medical emergencies, call our emergency helpline
                immediately.
              </p>

              <button className="bg-white text-red-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition">
                Call Emergency
              </button>

            </div>

            {/* Working Hours */}

            <div className="bg-white rounded-3xl shadow-md p-8">

              <h2 className="text-2xl font-bold mb-5">
                Hospital Timings
              </h2>

              <div className="space-y-3 text-gray-700">

                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span>8:00 AM - 9:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span>9:00 AM - 7:00 PM</span>
                </div>

                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span>Emergency Only</span>
                </div>

              </div>

            </div>

          </div>

        </div>

      </div>
    </main>
  );
}
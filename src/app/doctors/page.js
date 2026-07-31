import DoctorCard from "../components/doctorCard";

const specializations = [
  "Cardiologist",
  "Neurologist",
  "Orthopedic Surgeon",
  "Pediatrician",
  "Dermatologist",
  "General Physician",
  "ENT Specialist",
  "Gynecologist",
];

const qualifications = [
  "MBBS, MD",
  "MBBS, DM",
  "MBBS, MS",
  "MBBS, DNB",
];

const experience = [
  "5 Years",
  "7 Years",
  "9 Years",
  "11 Years",
  "13 Years",
  "15 Years",
];

const timings = [
  "9:00 AM - 1:00 PM",
  "10:00 AM - 5:00 PM",
  "11:00 AM - 6:00 PM",
  "2:00 PM - 8:00 PM",
];

export default async function DoctorsPage() {
  const res = await fetch("https://randomuser.me/api/?results=12", {
    cache: "no-store",
  });

  const data = await res.json();

  const doctors = data.results.map((doctor, index) => ({
    id: index + 1,
    name: `Dr. ${doctor.name.first} ${doctor.name.last}`,
    image: doctor.picture.large,
    phone: doctor.phone,
    email: doctor.email,
    gender: doctor.gender,
    location: `${doctor.location.city}, ${doctor.location.country}`,
    specialization:
      specializations[index % specializations.length],
    qualification:
      qualifications[index % qualifications.length],
    experience:
      experience[index % experience.length],
    timing:
      timings[index % timings.length],
    rating: (4.5 + Math.random() * 0.5).toFixed(1),
    available: index % 3 === 0 ? "Busy" : "Available",
  }));

  return (
    <section className="bg-slate-100 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-8">

        <div className="text-center mb-14">
          <span className="text-blue-700 font-semibold uppercase tracking-widest">
            Our Specialists
          </span>

          <h1 className="text-5xl font-bold text-slate-800 mt-3">
            Meet Our Medical Experts
          </h1>

          <p className="text-gray-600 mt-4 max-w-3xl mx-auto">
            Our experienced specialists are committed to delivering
            exceptional healthcare with compassion, expertise, and
            advanced medical technology.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-8">
          {doctors.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>

      </div>
    </section>
  );
}
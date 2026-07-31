
"use client";

import { useMemo, useState } from "react";

export default function AppointmentsPage() {
  const doctors = [
    { id: 1, name: "Dr. Sarah Wilson", department: "Cardiology", experience: "12 Years", availableDates: ["2026-07-25","2026-07-26"] },
    { id: 2, name: "Dr. James Anderson", department: "Neurology", experience: "10 Years", availableDates: ["2026-07-26"] },
    { id: 3, name: "Dr. Emily Carter", department: "Orthopedics", experience: "15 Years", availableDates: ["2026-07-25"] },
    { id: 4, name: "Dr. Michael Brown", department: "Pediatrics", experience: "8 Years", availableDates: ["2026-07-27"] },
    { id: 5, name: "Dr. Olivia Thomas", department: "Dermatology", experience: "9 Years", availableDates: ["2026-07-25","2026-07-28"] },
  ];

  const slots = ["09:00 AM","10:30 AM","12:00 PM","02:00 PM","04:00 PM"];

  const [department,setDepartment]=useState("All");
  const [doctorId,setDoctorId]=useState("");
  const [date,setDate]=useState("");
  const [status,setStatus]=useState("");
  const [slot,setSlot]=useState("");

  const filteredDoctors = useMemo(() => (
    department==="All"
      ? doctors
      : doctors.filter(d=>d.department===department)
  ),[department]);

  const selectedDoctor = doctors.find(d=>String(d.id)===doctorId);

  function checkAvailability(){
    if(!selectedDoctor || !date){
      setStatus("Please select a doctor and date.");
      return;
    }
    setStatus(
      selectedDoctor.availableDates.includes(date)
        ? "✅ Doctor is available."
        : "❌ Doctor is unavailable on this date."
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-8">
        <h1 className="text-4xl font-bold text-center text-blue-700">Book an Appointment</h1>

        <div className="grid md:grid-cols-2 gap-5 mt-8">
          <input className="border rounded-lg p-3" placeholder="Full Name"/>
          <input className="border rounded-lg p-3" placeholder="Phone Number"/>
          <input className="border rounded-lg p-3" placeholder="Email"/>
          <input className="border rounded-lg p-3" placeholder="Age"/>

          <select className="border rounded-lg p-3" value={department}
            onChange={e=>{setDepartment(e.target.value);setDoctorId("");}}>
            <option>All</option>
            <option>Cardiology</option>
            <option>Neurology</option>
            <option>Orthopedics</option>
            <option>Pediatrics</option>
            <option>Dermatology</option>
          </select>

          <select className="border rounded-lg p-3" value={doctorId}
            onChange={e=>setDoctorId(e.target.value)}>
            <option value="">Select Doctor</option>
            {filteredDoctors.map(d=>(
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          {selectedDoctor && (
            <div className="md:col-span-2 bg-blue-50 rounded-xl p-4">
              <h2 className="font-bold text-xl">{selectedDoctor.name}</h2>
              <p>{selectedDoctor.department}</p>
              <p>{selectedDoctor.experience} Experience</p>
            </div>
          )}

          <input type="date" className="border rounded-lg p-3" value={date}
            onChange={e=>setDate(e.target.value)}/>

          <select className="border rounded-lg p-3">
            <option>General Consultation</option>
            <option>Follow-up</option>
            <option>Routine Check-up</option>
            <option>Emergency Consultation</option>
          </select>

          <button onClick={checkAvailability}
            className="bg-blue-700 text-white rounded-lg p-3 hover:bg-blue-800">
            Check Availability
          </button>

          <div className="flex items-center font-semibold">{status}</div>

          <div className="md:col-span-2">
            <p className="font-semibold mb-2">Available Time Slots</p>
            <div className="flex flex-wrap gap-3">
              {slots.map(s=>(
                <button key={s}
                  onClick={()=>setSlot(s)}
                  className={`px-4 py-2 rounded-lg border ${slot===s?"bg-blue-700 text-white":"bg-white"}`}>
                  {s}
                </button>
              ))}
            </div>
          </div>

          <textarea rows={4} className="md:col-span-2 border rounded-lg p-3"
            placeholder="Additional Notes"/>

          <button className="md:col-span-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl font-semibold">
            Book Appointment
          </button>
        </div>
      </div>
    </main>
  );
}

import Sidebar from "./components/sidebar";

export default function Page() {
  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Doctor Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back, Doctor 👨‍⚕️
        </p>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-8">

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Today's Appointments</h2>
            <p className="text-3xl font-bold text-blue-700 mt-2">18</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Total Patients</h2>
            <p className="text-3xl font-bold text-green-600 mt-2">245</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Completed</h2>
            <p className="text-3xl font-bold text-purple-600 mt-2">12</p>
          </div>

          <div className="bg-white rounded-xl shadow p-6">
            <h2 className="text-gray-500">Pending</h2>
            <p className="text-3xl font-bold text-orange-500 mt-2">6</p>
          </div>

        </div>

        {/* Recent Appointments */}
        <div className="bg-white rounded-xl shadow mt-10 p-6">
          <h2 className="text-2xl font-semibold mb-5">
            Today's Appointments
          </h2>

          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="py-3">Patient</th>
                <th>Time</th>
                <th>Department</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              <tr className="border-b">
                <td className="py-4">Rahul Sharma</td>
                <td>09:00 AM</td>
                <td>Cardiology</td>
                <td className="text-green-600 font-semibold">
                  Confirmed
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-4">Priya Patel</td>
                <td>10:30 AM</td>
                <td>Neurology</td>
                <td className="text-orange-500 font-semibold">
                  Pending
                </td>
              </tr>

              <tr>
                <td className="py-4">Amit Verma</td>
                <td>12:00 PM</td>
                <td>Orthopedics</td>
                <td className="text-green-600 font-semibold">
                  Confirmed
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
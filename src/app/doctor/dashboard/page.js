import Sidebar from "../components/sidebar";

export default function Dashboard() {
  return (
    <div className="flex bg-slate-100 min-h-screen">
      <Sidebar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Doctor Dashboard
        </h1>

        <p className="text-gray-500 mt-2">
          Welcome back, Doctor 👨‍⚕️
        </p>
      </main>
    </div>
  );
}
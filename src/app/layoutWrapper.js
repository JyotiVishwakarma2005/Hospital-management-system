"use client";

import { usePathname } from "next/navigation";
import Navbar from "@/app/components/navbar";
import Footer from "@/app/components/footer";

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();

  // Hide Navbar & Footer on all doctor routes
  const isDoctorRoute = pathname === "/doctor" || pathname.startsWith("/doctor/");

  return (
    <>
      {!isDoctorRoute && <Navbar />}

      <main className="flex-1">
        {children}
      </main>

      {!isDoctorRoute && <Footer />}
    </>
  );
}
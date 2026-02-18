"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    if (!localStorage.getItem("isAdmin")) {
      router.push("/admin/login");
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem("isAdmin");
    router.push("/admin/login");
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-4xl font-bold text-gradient">Admin Dashboard</h1>
          <button 
            onClick={handleLogout}
            className="px-6 py-2 bg-red-600 rounded-full font-semibold"
          >
            Logout
          </button>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {[
            { label: "Total Students", value: "2000+", icon: "👩‍" },
            { label: "Teachers", value: "100+", icon: "👨‍" },
            { label: "Classes", value: "48", icon: "🏫" },
            { label: "Attendance", value: "94%", icon: "✅" },
          ].map((stat, i) => (
            <div key={i} className="glass p-6 rounded-2xl text-center">
              <div className="text-4xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold text-yellow-400 mb-1">{stat.value}</div>
              <div className="text-gray-300">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
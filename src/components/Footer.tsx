import { schoolInfo } from "@/data/schoolInfo";

export default function Footer() {
  return (
    <footer className="glass mt-20 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <h3 className="text-xl font-bold text-yellow-400 mb-2">
          {schoolInfo.name}
        </h3>
        <p className="text-gray-300 mb-4">
          📞 {schoolInfo.admin.phone} | ✉️ {schoolInfo.admin.email}
        </p>
        <p className="text-gray-400 text-sm">
          © 2025 - Developed by {schoolInfo.admin.name}
        </p>
      </div>
    </footer>
  );
}
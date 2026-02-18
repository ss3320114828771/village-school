import Link from "next/link";
import { schoolInfo } from "@/data/schoolInfo";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="text-6xl mb-6 animate-float">🏫</div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            {schoolInfo.name}
          </h1>
          <p className="text-xl text-gray-300 mb-8">
            Established {schoolInfo.established} • Empowering Girls Through Education
          </p>
          
          <div className="flex flex-wrap justify-center gap-4">
            <Link 
              href="/about"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:scale-105 transition"
            >
              About Us
            </Link>
            <Link 
              href="/contact"
              className="px-8 py-3 bg-gradient-to-r from-pink-600 to-rose-600 rounded-full font-semibold hover:scale-105 transition"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>

      {/* Quick Info Cards */}
      <section className="py-16 px-4">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">📚</div>
            <h3 className="text-xl font-bold mb-2">Quality Education</h3>
            <p className="text-gray-300">Modern teaching methods</p>
          </div>
          
          <div className="glass p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">👩‍🏫</div>
            <h3 className="text-xl font-bold mb-2">Expert Teachers</h3>
            <p className="text-gray-300">Experienced faculty</p>
          </div>
          
          <div className="glass p-6 rounded-2xl text-center">
            <div className="text-4xl mb-3">🏆</div>
            <h3 className="text-xl font-bold mb-2">Best Results</h3>
            <p className="text-gray-300">Excellent academic record</p>
          </div>
        </div>
      </section>
    </div>
  );
}
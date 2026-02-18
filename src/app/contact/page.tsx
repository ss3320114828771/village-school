"use client";
import { useState } from "react";
import { schoolInfo } from "@/data/schoolInfo";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent successfully!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12">Contact Us</h1>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Contact Form */}
          <div className="glass p-6 rounded-2xl">
            <h2 className="text-2xl font-bold mb-6 text-yellow-400">Send Message</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                value={form.name}
                onChange={(e) => setForm({...form, name: e.target.value})}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500"
                required
              />
              <input
                type="email"
                placeholder="Your Email"
                value={form.email}
                onChange={(e) => setForm({...form, email: e.target.value})}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500"
                required
              />
              <textarea
                placeholder="Your Message"
                value={form.message}
                onChange={(e) => setForm({...form, message: e.target.value})}
                rows={4}
                className="w-full px-4 py-3 rounded-lg bg-white/10 border border-white/20 focus:outline-none focus:border-purple-500"
                required
              />
              <button className="w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:scale-105 transition">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Info */}
          <div className="glass p-6 rounded-2xl space-y-6">
            <div>
              <h3 className="text-xl font-bold mb-2 text-yellow-400">Phone</h3>
              <p className="text-gray-300">{schoolInfo.admin.phone}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-yellow-400">Email</h3>
              <p className="text-gray-300">{schoolInfo.admin.email}</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2 text-yellow-400">Address</h3>
              <p className="text-gray-300">{schoolInfo.admin.address}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
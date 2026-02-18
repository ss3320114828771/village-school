"use client";

import { schoolInfo } from "@/data/schoolInfo";
import Link from "next/link";

export default function DirectionsPage() {
  const routes = [
    {
      from: "Faisalabad",
      distance: "65 km",
      time: "1.5 hours",
      icon: "🚗",
      steps: [
        "Take Faisalabad-Chiniot Road (N-115)",
        "Continue straight for 45 km",
        "At Bhawana Chowk, turn right",
        "Travel 2 km to Village Adlana",
        "School will be on your left"
      ]
    },
    {
      from: "Chiniot",
      distance: "30 km",
      time: "45 minutes",
      icon: "🚌",
      steps: [
        "Take Chiniot-Bhawana Road",
        "Continue for 25 km",
        "Enter Bhawana city",
        "Follow signs to Village Adlana",
        "School is 2 km from main city"
      ]
    },
    {
      from: "Lahore",
      distance: "180 km",
      time: "3 hours",
      icon: "🚙",
      steps: [
        "Take M3 Motorway (Lahore-Sargodha)",
        "Exit at Pindi Bhattian Interchange",
        "Take Chiniot Road",
        "Continue to Bhawana via Chiniot",
        "Follow local signs to Adlana"
      ]
    },
    {
      from: "Sargodha",
      distance: "90 km",
      time: "2 hours",
      icon: "🚕",
      steps: [
        "Take Sargodha-Chiniot Road",
        "Travel 65 km to Chiniot",
        "Continue to Bhawana (25 km)",
        "Turn towards Village Adlana",
        "Destination on right side"
      ]
    }
  ];

  const landmarks = [
    { name: "Bhawana Chowk", distance: "2 km", icon: "🏛️" },
    { name: "Bhawana Link Road", distance: "1.5 km", icon: "🛣️" },
    { name: "Adlana Bus Stop", distance: "500 m", icon: "🚏" },
    { name: "Main Market Bhawana", distance: "2.5 km", icon: "🏪" }
  ];

  return (
    <div className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="text-6xl mb-4 animate-float">📍</div>
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            How to Reach Us
          </h1>
          <p className="text-gray-300 text-lg">
            Find the best route to Government Girls High School Bhawana
          </p>
        </div>

        {/* Main Address Card */}
        <div className="glass p-8 rounded-3xl mb-8 gradient-border">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
            <span>🏫</span> Complete Address
          </h2>
          <div className="space-y-3 text-gray-300">
            <p className="text-lg">
              <strong className="text-white">School Name:</strong> {schoolInfo.name}
            </p>
            <p>
              <strong className="text-white">Street:</strong> Village Adlana, Near Bus Stop
            </p>
            <p>
              <strong className="text-white">City:</strong> Bhawana
            </p>
            <p>
              <strong className="text-white">District:</strong> Chiniot
            </p>
            <p>
              <strong className="text-white">Province:</strong> Punjab, Pakistan
            </p>
            <p>
              <strong className="text-white">Contact:</strong> {schoolInfo.admin.phone}
            </p>
          </div>
        </div>

        {/* Routes from Different Cities */}
        <h2 className="text-3xl font-bold mb-8 text-center text-gradient">
          Routes from Major Cities
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {routes.map((route, index) => (
            <div key={index} className="glass p-6 rounded-2xl card-3d hover:scale-105 transition-transform">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{route.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white">From {route.from}</h3>
                    <p className="text-gray-400 text-sm">{route.distance} • {route.time}</p>
                  </div>
                </div>
              </div>
              
              <ol className="space-y-2">
                {route.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-gray-300 text-sm">
                    <span className="flex-shrink-0 w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-xs font-bold">
                      {i + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>

        {/* Nearby Landmarks */}
        <div className="glass p-8 rounded-3xl mb-8">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
            <span>🗺️</span> Nearby Landmarks
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {landmarks.map((landmark, index) => (
              <div key={index} className="bg-white/5 p-4 rounded-xl text-center hover:bg-white/10 transition">
                <div className="text-3xl mb-2">{landmark.icon}</div>
                <h3 className="font-semibold text-white mb-1">{landmark.name}</h3>
                <p className="text-gray-400 text-sm">{landmark.distance}</p>
              </div>
            ))}
          </div>
        </div>

        {/* GPS Coordinates & Map */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
              <span>📍</span> GPS Coordinates
            </h3>
            <div className="space-y-2 text-gray-300">
              <p><strong>Latitude:</strong> 31.5497° N</p>
              <p><strong>Longitude:</strong> 73.2933° E</p>
              <p className="text-sm text-gray-400 mt-4">
                Copy these coordinates into your GPS navigation app
              </p>
            </div>
          </div>

          <div className="glass p-6 rounded-2xl">
            <h3 className="text-xl font-bold mb-4 text-yellow-400 flex items-center gap-2">
              <span>🗺️</span> Open in Maps
            </h3>
            <div className="space-y-3">
              <a
                href="https://www.google.com/maps/search/?api=1&query=31.5497,73.2933"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold text-center hover:scale-105 transition-transform"
              >
                Open Google Maps
              </a>
              <a
                href="https://maps.apple.com/?q=31.5497,73.2933"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 bg-white/10 rounded-full font-semibold text-center hover:bg-white/20 transition"
              >
                Open Apple Maps
              </a>
            </div>
          </div>
        </div>

        {/* Transportation Options */}
        <div className="glass p-8 rounded-3xl mb-8">
          <h2 className="text-2xl font-bold mb-6 text-yellow-400 flex items-center gap-2">
            <span>🚇</span> Transportation Options
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-3">🚌</div>
              <h3 className="font-bold text-lg mb-2">By Bus</h3>
              <p className="text-gray-300 text-sm">
                Regular bus service available from Faisalabad, Chiniot, and Sargodha to Bhawana. 
                Get down at Adlana Bus Stop.
              </p>
            </div>
            
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-3">🚕</div>
              <h3 className="font-bold text-lg mb-2">By Taxi</h3>
              <p className="text-gray-300 text-sm">
                Taxis and ride-sharing services available from major cities. 
                Direct route to school entrance.
              </p>
            </div>
            
            <div className="bg-white/5 p-6 rounded-xl">
              <div className="text-4xl mb-3">🚗</div>
              <h3 className="font-bold text-lg mb-2">By Car</h3>
              <p className="text-gray-300 text-sm">
                Well-connected roads with clear signage. 
                Ample parking available at school premises.
              </p>
            </div>
          </div>
        </div>

        {/* Contact for Directions */}
        <div className="glass p-8 rounded-3xl text-center">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">Need Help Finding Us?</h2>
          <p className="text-gray-300 mb-6">
            Contact our administrator for detailed directions or pickup assistance
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mb-6">
            <a
              href={`tel:${schoolInfo.admin.phone}`}
              className="px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              📞 Call Now
            </a>
            <Link
              href="/contact"
              className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full font-semibold hover:scale-105 transition-transform"
            >
              ✉️ Send Message
            </Link>
          </div>
          
          <p className="text-gray-400 text-sm">
            Contact: {schoolInfo.admin.name}<br />
            Phone: {schoolInfo.admin.phone}
          </p>
        </div>
      </div>
    </div>
  );
}
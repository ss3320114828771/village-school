import { schoolInfo } from "@/data/schoolInfo";

export default function AboutPage() {
  return (
    <div className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-bold text-center mb-12 text-gradient">
          About Our School
        </h1>

        <div className="glass p-8 rounded-3xl mb-8">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">Our History</h2>
          <p className="text-gray-300 leading-relaxed">
            Government Girls Higher Secondary School Bhawana was established in 1948.
            We have been providing quality education to girls for over 75 years.
          </p>
        </div>

        <div className="glass p-8 rounded-3xl">
          <h2 className="text-2xl font-bold mb-4 text-yellow-400">Contact Person</h2>
          <div className="space-y-2 text-gray-300">
            <p><strong>Name:</strong> {schoolInfo.admin.name}</p>
            <p><strong>Phone:</strong> {schoolInfo.admin.phone}</p>
            <p><strong>Email:</strong> {schoolInfo.admin.email}</p>
            <p><strong>Address:</strong> {schoolInfo.admin.address}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
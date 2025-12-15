import React, { useState, useEffect } from "react";

export default function Login() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
  });

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(saved);
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAdd = () => {
    const { name, email, phone, course } = form;

    if (!name || !email || !phone || !course) {
      alert("Please fill all fields");
      return;
    }

    const updated = [...students, form];
    setStudents(updated);
    localStorage.setItem("students", JSON.stringify(updated));

    setForm({ name: "", email: "", phone: "", course: "" });
  };

  return (
    <div className="min-h-screen  from-gray-200 to-gray-400 flex justify-center items-start py-12">

      <div className="w-96 bg-white/70 backdrop-blur-lg shadow-2xl p-8 rounded-3xl border border-white/20">

        <h1 className="text-3xl font-bold text-center mb-8 text-gray-800">
          Student Form
        </h1>

        <div className="space-y-4">
          <input
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter Name"
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-gray-500 outline-none"
          />

          <input
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Enter Email"
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-gray-500 outline-none"
          />

          <input
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Enter Phone"
            type="number"
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-gray-500 outline-none"
          />

          <select
            name="course"
            value={form.course}
            onChange={handleChange}
            className="w-full border border-gray-300 rounded-xl p-3 focus:ring-2 focus:ring-gray-500 outline-none"
          >
            <option value="">Select Course</option>
            <option value="React JS">React JS</option>
            <option value="Node JS">Node JS</option>
            <option value="Python">Python</option>
            <option value="Java">Java</option>
          </select>

          <button
            onClick={handleAdd}
            className="w-full bg-gray-800 text-white py-3 rounded-xl shadow-md font-semibold hover:bg-black transition"
          >
            Add Student
          </button>
        </div>

        <h2 className="text-2xl font-bold mt-10 mb-4 text-gray-800">
          Saved Students
        </h2>

        <div className="space-y-4">
          {students.map((s, i) => (
            <div
              key={i}
              className="p-4 rounded-xl bg-white shadow-md border border-gray-200"
            >
              <p><span className="font-semibold">Name:</span> {s.name}</p>
              <p><span className="font-semibold">Email:</span> {s.email}</p>
              <p><span className="font-semibold">Phone:</span> {s.phone}</p>
              <p><span className="font-semibold">Course:</span> {s.course}</p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

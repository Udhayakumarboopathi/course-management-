import React, { useState } from "react";
import { Link, Routes, Route } from "react-router-dom";

// Pages
import Profile from "./trainer/Profile";
import Courses from "./trainer/Courses";
import Schedule from "./trainer/Schedule";
import Enrollments from "./trainer/Enrollments";
import Assessments from "./trainer/Assessments";
import Overview from "./trainer/Overview";

export default function TrainerDashboard() {
  const [isOpen] = useState(true);

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className={`bg-indigo-700 text-white w-64 p-6 ${isOpen ? "" : "hidden md:block"}`}>
        <h2 className="text-2xl font-bold mb-8">Trainer Dashboard</h2>
        <nav className="space-y-4">
          <Link to="" className="block hover:bg-indigo-600 p-2 rounded">🏠 Overview</Link>
          <Link to="profile" className="block hover:bg-indigo-600 p-2 rounded">👤 Profile</Link>
          <Link to="courses" className="block hover:bg-indigo-600 p-2 rounded">📚 Courses</Link>
          <Link to="schedule" className="block hover:bg-indigo-600 p-2 rounded">📅 Schedule</Link>
          <Link to="enrollments" className="block hover:bg-indigo-600 p-2 rounded">👥 Enrollments</Link>
          <Link to="assessments" className="block hover:bg-indigo-600 p-2 rounded">📝 Assessments</Link>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6 overflow-y-auto">
        <Routes>
          <Route index element={<Overview />} />
          <Route path="profile" element={<Profile />} />
          <Route path="courses" element={<Courses />} />
          <Route path="schedule" element={<Schedule />} />
          <Route path="enrollments" element={<Enrollments />} />
          <Route path="assessments" element={<Assessments />} />
        </Routes>
      </div>
    </div>
  );
}



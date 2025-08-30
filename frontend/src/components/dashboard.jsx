import React, { useEffect, useState } from "react";


export default function TrainerDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));
  const [trainer, setTrainer] = useState(null);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadData() {
      try {
        if (!user?.id) {
          setError("User not found. Please log in again.");
          setLoading(false);
          return;
        }

        const trainerRes = await fetch(`/api/trainers/user/${user.id}`);
        if (!trainerRes.ok) throw new Error("Failed to load trainer profile");
        const trainerData = await trainerRes.json();
        setTrainer(trainerData);

        if (!trainerData?.id) {
          setCourses([]);
          setLoading(false);
          return;
        }

        const coursesRes = await fetch(`/api/courses/trainer/${trainerData.id}`);
        if (!coursesRes.ok) throw new Error("Failed to load courses");
        const coursesData = await coursesRes.json();
        setCourses(Array.isArray(coursesData) ? coursesData : []);
      } catch (e) {
        setError(e.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    loadData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-gray-100">
      <div className="w-full max-w-6xl p-6 mt-10">
        <h1 className="text-3xl font-bold text-indigo-700 mb-2 text-center">Trainer Dashboard</h1>
        <p className="text-lg text-gray-700 text-center mb-6">
          Welcome{user ? `, ${user.username}` : "!"}
        </p>

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded mb-4 text-center">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-sm font-semibold text-gray-500">Your Role</h2>
            <p className="text-gray-800">{user ? user.role : "Trainer"}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-sm font-semibold text-gray-500">Email</h2>
            <p className="text-gray-800">{user ? user.email : "Not available"}</p>
          </div>
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-sm font-semibold text-gray-500">Trainer Name</h2>
            <p className="text-gray-800">{trainer?.professionalName || "-"}</p>
          </div>
        </div>

        <h2 className="text-2xl font-semibold text-indigo-700 mb-3">Your Courses</h2>

        {loading ? (
          <div className="text-center text-gray-600">Loading courses...</div>
        ) : courses.length === 0 ? (
          <div className="text-center text-gray-600">No courses found.</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div key={course.id} className="bg-white rounded-xl shadow p-5 border border-gray-100">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-xl font-bold text-gray-900">{course.courseTitle}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    course.status === "APPROVED"
                      ? "bg-green-100 text-green-700"
                      : course.status === "PENDING_APPROVAL"
                      ? "bg-yellow-100 text-yellow-800"
                      : course.status === "REJECTED"
                      ? "bg-red-100 text-red-700"
                      : "bg-gray-100 text-gray-700"
                  }`}>
                    {course.status}
                  </span>
                </div>
                <p className="text-gray-700 text-sm mb-3 line-clamp-3">{course.description}</p>
                <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mb-3">
                  <div>
                    <span className="font-medium text-gray-800">Start:</span>{" "}
                    {course.startDate || "-"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">End:</span>{" "}
                    {course.endDate || "-"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Duration:</span>{" "}
                    {course.courseDuration || "-"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Category:</span>{" "}
                    {course.category || "-"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Capacity:</span>{" "}
                    {course.capacity ?? "-"}
                  </div>
                  <div>
                    <span className="font-medium text-gray-800">Price:</span>{" "}
                    {course.price != null ? `$${course.price}` : "-"}
                  </div>
                </div>
                <div className="flex justify-end">
                  <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
 
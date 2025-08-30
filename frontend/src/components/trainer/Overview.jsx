import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function Overview() {
  const [stats, setStats] = useState({
    totalCourses: 0,
    studentsEnrolled: 0,
    upcomingClasses: 0
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);

  useEffect(() => {
    loadDashboardStats();
  }, [user]);

  async function loadDashboardStats() {
    try {
      setLoading(true);
      setError("");

      // Get user ID from context (fallback to trainer ID 1 for testing)
      const userId = user?.id || 1;
      
      if (!userId) {
        throw new Error("Please log in again.");
      }

      // Fetch total courses for this trainer
      const coursesResponse = await fetch(`/api/courses/user/${userId}`);
      if (!coursesResponse.ok) throw new Error("Failed to load courses");
      const courses = await coursesResponse.json();
      
      // Fetch total enrollments across all courses
      let totalEnrollments = 0;
      for (const course of courses) {
        try {
          const enrollmentsResponse = await fetch(`/api/enrollments/course/${course.id}`);
          if (enrollmentsResponse.ok) {
            const enrollments = await enrollmentsResponse.json();
            totalEnrollments += enrollments.length;
          }
        } catch (e) {
          console.warn(`Failed to load enrollments for course ${course.id}:`, e);
        }
      }

      // Fetch upcoming schedules (classes in the future)
      let upcomingClasses = 0;
      try {
        const schedulesResponse = await fetch(`/api/schedules`);
        if (schedulesResponse.ok) {
          const schedules = await schedulesResponse.json();
          const now = new Date();
          upcomingClasses = schedules.filter(schedule => {
            const startTime = new Date(schedule.startTime);
            return startTime > now;
          }).length;
        }
      } catch (e) {
        console.warn("Failed to load schedules:", e);
      }

      setStats({
        totalCourses: courses.length,
        studentsEnrolled: totalEnrollments,
        upcomingClasses: upcomingClasses
      });

    } catch (e) {
      setError(e.message || "Failed to load dashboard statistics");
      console.error("Dashboard stats error:", e);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-600 p-4 bg-red-50 rounded-lg">
        {error}
        <button 
          onClick={loadDashboardStats}
          className="ml-4 text-blue-600 hover:text-blue-800 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard Overview</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">📚 Total Courses</h3>
            <span className="text-sm text-gray-500">Active</span>
          </div>
          <p className="text-3xl font-bold text-blue-600 mt-2">{stats.totalCourses}</p>
          <p className="text-sm text-gray-500 mt-1">Courses you're teaching</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">👥 Students Enrolled</h3>
            <span className="text-sm text-gray-500">Total</span>
          </div>
          <p className="text-3xl font-bold text-green-600 mt-2">{stats.studentsEnrolled}</p>
          <p className="text-sm text-gray-500 mt-1">Across all courses</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-gray-700">📅 Upcoming Classes</h3>
            <span className="text-sm text-gray-500">Next 30 days</span>
          </div>
          <p className="text-3xl font-bold text-purple-600 mt-2">{stats.upcomingClasses}</p>
          <p className="text-sm text-gray-500 mt-1">Scheduled sessions</p>
        </div>
      </div>

      {/* Additional Stats Section */}
      <div className="mt-8">
        <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <button 
            onClick={() => window.location.href = '/trainer/courses'}
            className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors text-center"
          >
            <div className="text-2xl mb-2">📚</div>
            <div className="font-semibold">Manage Courses</div>
          </button>
          
          <button 
            onClick={() => window.location.href = '/trainer/schedule'}
            className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors text-center"
          >
            <div className="text-2xl mb-2">📅</div>
            <div className="font-semibold">View Schedule</div>
          </button>
          
          <button 
            onClick={() => window.location.href = '/trainer/enrollments'}
            className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition-colors text-center"
          >
            <div className="text-2xl mb-2">👥</div>
            <div className="font-semibold">Check Enrollments</div>
          </button>
          
          <button 
            onClick={() => window.location.href = '/trainer/assessments'}
            className="bg-orange-600 text-white p-4 rounded-lg hover:bg-orange-700 transition-colors text-center"
          >
            <div className="text-2xl mb-2">📝</div>
            <div className="font-semibold">Manage Assessments</div>
          </button>
        </div>
      </div>
    </div>
  );
}



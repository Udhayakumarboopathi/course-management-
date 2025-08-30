import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function MyEnrollments() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };

  useEffect(() => {
    loadMyEnrollments();
  }, []);

  async function loadMyEnrollments() {
    try {
      setLoading(true);
      setError("");

      const userId = currentUser.id;

      // Get student's enrollments
      const enrollmentsResponse = await fetch(`/api/enrollments/user/${userId}`);
      if (!enrollmentsResponse.ok) {
        const errorText = await enrollmentsResponse.text();
        throw new Error(`Failed to load enrollments: ${enrollmentsResponse.status} ${errorText}`);
      }
      
      const enrollmentsData = await enrollmentsResponse.json();
      
      // Get course details for each enrollment
      const enrollmentsWithCourseDetails = await Promise.all(
        enrollmentsData.map(async (enrollment) => {
                     try {
             const courseResponse = await fetch(`/api/courses/${enrollment.courseId}`);
             if (courseResponse.ok) {
               const course = await courseResponse.json();
               return {
                 ...enrollment,
                 courseTitle: course.title,
                 courseDescription: course.description,
                 courseStatus: course.status
               };
             } else {
               console.warn(`Failed to load course ${enrollment.courseId}: ${courseResponse.status}`);
             }
           } catch (e) {
             console.warn(`Failed to load course details for course ${enrollment.courseId}:`, e);
           }
           return enrollment;
        })
      );

      setEnrollments(enrollmentsWithCourseDetails);
    } catch (e) {
      setError(e.message || "Failed to load enrollments");
      console.error("Load enrollments error:", e);
    } finally {
      setLoading(false);
    }
  }

  async function cancelEnrollment(enrollmentId) {
    if (!enrollmentId) {
      alert("Invalid enrollment ID");
      return;
    }
    
    if (!window.confirm("Are you sure you want to cancel this enrollment?")) return;
    
    try {
      const response = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: 'DELETE'
      });
      
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to cancel enrollment: ${response.status} ${errorText}`);
      }
      
      // Remove from local state
      setEnrollments(prev => prev.filter(e => e.id !== enrollmentId));
      alert("Enrollment cancelled successfully!");
    } catch (e) {
      alert("Failed to cancel enrollment: " + e.message);
      console.error("Cancel enrollment error:", e);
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
          onClick={loadMyEnrollments}
          className="ml-4 text-blue-600 hover:text-blue-800 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Enrollments</h2>
        <p className="text-gray-600">View your current course enrollments and progress</p>
      </div>

      {enrollments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">👥</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No enrollments yet</h3>
          <p className="text-gray-600">Enroll in courses to get started with your learning journey</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {enrollments.map((enrollment) => (
            <div key={enrollment.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {enrollment.courseTitle || `Course #${enrollment.courseId}`}
                  </h3>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    enrollment.status === 'ENROLLED' 
                      ? 'bg-green-100 text-green-800'
                      : enrollment.status === 'COMPLETED'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {enrollment.status}
                  </span>
                </div>

                {enrollment.courseDescription && (
                  <p className="text-gray-600 text-sm mb-4 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                    {enrollment.courseDescription}
                  </p>
                )}

                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <span className="font-medium w-20">Enrollment ID:</span>
                    <span>#{enrollment.id}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Course ID:</span>
                    <span>#{enrollment.courseId}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Student ID:</span>
                    <span>#{enrollment.userId}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Enrolled:</span>
                    <span>{enrollment.enrollmentDate ? new Date(enrollment.enrollmentDate).toLocaleDateString() : 'Not specified'}</span>
                  </div>
                  {enrollment.courseStatus && (
                    <div className="flex items-center">
                      <span className="font-medium w-20">Course Status:</span>
                      <span className="capitalize">{enrollment.courseStatus.toLowerCase()}</span>
                    </div>
                  )}
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => window.location.href = `/student`}
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm"
                  >
                    View Assessments
                  </button>
                  <button
                    onClick={() => cancelEnrollment(enrollment.id)}
                    className="px-4 py-2 border border-red-300 text-red-600 rounded-lg hover:bg-red-50 transition-colors text-sm"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Enrollment Summary */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Enrollment Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{enrollments.length}</div>
            <div className="text-sm text-gray-600">Total Enrollments</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {enrollments.filter(e => e.status === 'ENROLLED').length}
            </div>
            <div className="text-sm text-gray-600">Active</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">
              {enrollments.filter(e => e.status === 'COMPLETED').length}
            </div>
            <div className="text-sm text-gray-600">Completed</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {enrollments.filter(e => e.status === 'CANCELLED').length}
            </div>
            <div className="text-sm text-gray-600">Cancelled</div>
          </div>
        </div>
      </div>
    </div>
  );
}

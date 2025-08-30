import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function AvailableCourses({ onEnrollmentChange }) {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [enrolling, setEnrolling] = useState({});
  const { user } = useContext(AuthContext);
  
  // Default prop value
  const handleEnrollmentChange = onEnrollmentChange || (() => {});
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };

  useEffect(() => {
    loadAvailableCourses();
  }, []);

  async function loadAvailableCourses() {
    try {
      setLoading(true);
      setError("");

      // Fetch all available courses
      const response = await fetch('/api/courses');
      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to load courses: ${response.status} ${errorText}`);
      }
      
      const allCourses = await response.json();
      
      // Filter only ACTIVE courses
      const activeCourses = allCourses.filter(course => course.status === 'ACTIVE');
      
      // For each course, check if student is already enrolled
      const coursesWithEnrollmentStatus = await Promise.all(
        activeCourses.map(async (course) => {
          try {
            const enrollmentsResponse = await fetch(`/api/enrollments/course/${course.id}`);
            if (enrollmentsResponse.ok) {
              const enrollments = await enrollmentsResponse.json();
              const isEnrolled = enrollments.some(enrollment => enrollment.userId === currentUser.id);
              return { ...course, isEnrolled };
            }
          } catch (e) {
            console.warn(`Failed to check enrollment for course ${course.id}:`, e);
          }
          return { ...course, isEnrolled: false };
        })
      );

      setCourses(coursesWithEnrollmentStatus);
    } catch (e) {
      setError(e.message || "Failed to load available courses");
      console.error("Load courses error:", e);
    } finally {
      setLoading(false);
    }
  }

  async function enrollInCourse(courseId) {
    if (!currentUser?.id) {
      alert("Please log in to enroll in courses");
      return;
    }
    
    if (!courseId) {
      alert("Invalid course ID");
      return;
    }
    
    try {
      setEnrolling(prev => ({ ...prev, [courseId]: true }));

      const enrollmentData = {
        userId: currentUser.id,
        courseId: courseId,
        status: "ENROLLED"
      };

      const response = await fetch('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(enrollmentData)
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Failed to enroll in course: ${response.status} ${errorText}`);
      }

      // Update local state to show enrollment
      setCourses(prev => prev.map(course => 
        course.id === courseId 
          ? { ...course, isEnrolled: true }
          : course
      ));

      alert("Successfully enrolled in course!");
      
      // Notify parent component about enrollment change
      handleEnrollmentChange();
    } catch (e) {
      alert("Failed to enroll: " + e.message);
      console.error("Enrollment error:", e);
    } finally {
      setEnrolling(prev => ({ ...prev, [courseId]: false }));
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
          onClick={loadAvailableCourses}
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Available Courses</h2>
        <p className="text-gray-600">Browse and enroll in courses that interest you</p>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📚</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No courses available</h3>
          <p className="text-gray-600">Check back later for new course offerings</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {course.title}
                  </h3>
                  {course.isEnrolled ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Enrolled
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      Available
                    </span>
                  )}
                </div>

                <p className="text-gray-600 text-sm mb-4 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {course.description || "No description available"}
                </p>

                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <span className="font-medium w-20">Course ID:</span>
                    <span>#{course.id}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Status:</span>
                    <span className="capitalize">{course.status?.toLowerCase()}</span>
                  </div>
                  {course.createdAt && (
                    <div className="flex items-center">
                      <span className="font-medium w-20">Created:</span>
                      <span>{new Date(course.createdAt).toLocaleDateString()}</span>
                    </div>
                  )}
                </div>

                {course.isEnrolled ? (
                  <button
                    disabled
                    className="w-full bg-gray-300 text-gray-500 px-4 py-2 rounded-lg cursor-not-allowed"
                  >
                    Already Enrolled
                  </button>
                ) : (
                  <button
                    onClick={() => enrollInCourse(course.id)}
                    disabled={enrolling[course.id]}
                    className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {enrolling[course.id] ? (
                      <span className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                        Enrolling...
                      </span>
                    ) : (
                      "Enroll Now"
                    )}
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Course Statistics */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Course Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{courses.length}</div>
            <div className="text-sm text-gray-600">Total Available</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {courses.filter(c => c.isEnrolled).length}
            </div>
            <div className="text-sm text-gray-600">Enrolled</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-orange-600">
              {courses.filter(c => !c.isEnrolled).length}
            </div>
            <div className="text-sm text-gray-600">Available to Enroll</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function StudentProfile() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };

  useEffect(() => {
    loadStudentProfile();
  }, []);

  async function loadStudentProfile() {
    try {
      setLoading(true);
      setError("");

      const userId = currentUser.id;

      // Get student's enrollments for statistics
      const enrollmentsResponse = await fetch(`/api/enrollments/user/${userId}`);
      let totalEnrollments = 0;
      let activeEnrollments = 0;
      
      if (!enrollmentsResponse.ok) {
        const errorText = await enrollmentsResponse.text();
        throw new Error(`Failed to load enrollments: ${enrollmentsResponse.status} ${errorText}`);
      }
      
      // Read the response body only once
      const enrollments = await enrollmentsResponse.json();
      totalEnrollments = enrollments.length;
      activeEnrollments = enrollments.filter(e => e.status === 'ENROLLED').length;

      // Get student's assessments for progress
      let totalAssessments = 0;
      let completedAssessments = 0;
      
      for (const enrollment of enrollments) {
        try {
          const assessmentsResponse = await fetch(`/api/assessments/course/${enrollment.courseId}`);
          if (assessmentsResponse.ok) {
            const assessments = await assessmentsResponse.json();
            totalAssessments += assessments.length;
          } else {
            console.warn(`Failed to load assessments for course ${enrollment.courseId}: ${assessmentsResponse.status}`);
          }
        } catch (e) {
          console.warn(`Failed to load assessments for course ${enrollment.courseId}:`, e);
        }
      }

      // Create profile object
      const studentProfile = {
        id: userId,
        username: currentUser.username,
        email: `student${userId}@example.com`,
        role: "STUDENT",
        joinDate: "2024-01-01",
        totalEnrollments,
        activeEnrollments,
        totalAssessments,
        completedAssessments,
        courses: []
      };

      // Get course details for enrolled courses
      for (const enrollment of enrollments) {
        try {
          const courseResponse = await fetch(`/api/courses/${enrollment.courseId}`);
          if (courseResponse.ok) {
            const course = await courseResponse.json();
            studentProfile.courses.push({
              id: course.id,
              title: course.title,
              status: course.status,
              enrollmentStatus: enrollment.status,
              enrollmentDate: enrollment.enrollmentDate
            });
          } else {
            console.warn(`Failed to load course ${enrollment.courseId}: ${courseResponse.status}`);
          }
        } catch (e) {
          console.warn(`Failed to load course details for course ${enrollment.courseId}:`, e);
        }
      }

      setProfile(studentProfile);
    } catch (e) {
      setError(e.message || "Failed to load profile");
      console.error("Load profile error:", e);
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
          onClick={loadStudentProfile}
          className="ml-4 text-blue-600 hover:text-blue-800 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="text-center py-12">
        <div className="text-6xl mb-4">👤</div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Profile not found</h3>
        <p className="text-gray-600">Unable to load student profile</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl font-bold">
            {profile.username.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-2xl font-bold text-gray-900">{profile.username}</h2>
            <p className="text-gray-600">{profile.email}</p>
            <p className="text-sm text-gray-500">Student ID: #{profile.id}</p>
          </div>
          <div className="text-right">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
              {profile.role}
            </span>
            <p className="text-sm text-gray-500 mt-1">Member since {profile.joinDate}</p>
          </div>
        </div>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">{profile.totalEnrollments}</div>
          <div className="text-sm text-gray-600">Total Enrollments</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{profile.activeEnrollments}</div>
          <div className="text-sm text-gray-600">Active Courses</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">{profile.totalAssessments}</div>
          <div className="text-sm text-gray-600">Available Assessments</div>
        </div>
        <div className="bg-white rounded-lg shadow p-6 text-center">
          <div className="text-3xl font-bold text-orange-600 mb-2">{profile.completedAssessments}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
      </div>

      {/* Enrolled Courses */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Enrolled Courses</h3>
        </div>
        <div className="p-6">
          {profile.courses.length === 0 ? (
            <div className="text-center py-8">
              <div className="text-4xl mb-2">📚</div>
              <p className="text-gray-600">No courses enrolled yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {profile.courses.map((course) => (
                <div key={course.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">{course.title}</h4>
                    <p className="text-sm text-gray-500">Course ID: #{course.id}</p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      course.enrollmentStatus === 'ENROLLED' 
                        ? 'bg-green-100 text-green-800'
                        : course.enrollmentStatus === 'COMPLETED'
                        ? 'bg-blue-100 text-blue-800'
                        : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {course.enrollmentStatus}
                    </span>
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      course.status === 'ACTIVE' 
                        ? 'bg-green-100 text-green-800'
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {course.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Academic Progress */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Academic Progress</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Course Completion</span>
            <span className="font-medium text-gray-900">
              {profile.totalEnrollments > 0 
                ? Math.round((profile.activeEnrollments / profile.totalEnrollments) * 100) 
                : 0}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${profile.totalEnrollments > 0 
                  ? Math.round((profile.activeEnrollments / profile.totalEnrollments) * 100) 
                  : 0}%` 
              }}
            ></div>
          </div>
          
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Assessment Completion</span>
            <span className="font-medium text-gray-900">
              {profile.totalAssessments > 0 
                ? Math.round((profile.completedAssessments / profile.totalAssessments) * 100) 
                : 0}%
            </span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300"
              style={{ 
                width: `${profile.totalAssessments > 0 
                  ? Math.round((profile.completedAssessments / profile.totalAssessments) * 100) 
                  : 0}%` 
              }}
            ></div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                     <button 
             onClick={() => window.location.href = '/student'}
             className="bg-blue-600 text-white p-4 rounded-lg hover:bg-blue-700 transition-colors text-center"
           >
             <div className="text-2xl mb-2">📚</div>
             <div className="font-semibold">Browse Courses</div>
           </button>
           
           <button 
             onClick={() => window.location.href = '/student'}
             className="bg-green-600 text-white p-4 rounded-lg hover:bg-green-700 transition-colors text-center"
           >
             <div className="text-2xl mb-2">📝</div>
             <div className="font-semibold">Take Assessments</div>
           </button>
           
           <button 
             onClick={() => window.location.href = '/student'}
             className="bg-purple-600 text-white p-4 rounded-lg hover:bg-purple-700 transition-colors text-center"
           >
             <div className="text-2xl mb-2">📅</div>
             <div className="font-semibold">View Schedule</div>
           </button>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function MySchedule() {
  const [schedules, setSchedules] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const { user } = useContext(AuthContext);
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };

  useEffect(() => {
    loadMySchedule();
  }, []);

  async function loadMySchedule() {
    try {
      setLoading(true);
      setError("");

      const userId = currentUser.id;

      // First, get student's enrollments
      const enrollmentsResponse = await fetch(`/api/enrollments/user/${userId}`);
      if (!enrollmentsResponse.ok) {
        const errorText = await enrollmentsResponse.text();
        throw new Error(`Failed to load enrollments: ${enrollmentsResponse.status} ${errorText}`);
      }
      
      const enrollments = await enrollmentsResponse.json();
      
      // Get schedules for each enrolled course
      const allSchedules = [];
      for (const enrollment of enrollments) {
                 try {
           const schedulesResponse = await fetch(`/api/schedules`);
           if (schedulesResponse.ok) {
             const courseSchedules = await schedulesResponse.json();
             
             // Filter schedules for this course
             const courseSchedulesFiltered = courseSchedules.filter(schedule => 
               schedule.courseId === enrollment.courseId
             );
             
             // Get course details
             const courseResponse = await fetch(`/api/courses/${enrollment.courseId}`);
             if (courseResponse.ok) {
               const course = await courseResponse.json();
               
               // Add course info to each schedule
               courseSchedulesFiltered.forEach(schedule => {
                 allSchedules.push({
                   ...schedule,
                   courseTitle: course.title,
                   courseId: course.id
                 });
               });
             } else {
               console.warn(`Failed to load course ${enrollment.courseId}: ${courseResponse.status}`);
             }
           } else {
             console.warn(`Failed to load schedules: ${schedulesResponse.status}`);
           }
         } catch (e) {
           console.warn(`Failed to load schedules for course ${enrollment.courseId}:`, e);
         }
      }

      // Sort schedules by start time
      allSchedules.sort((a, b) => new Date(a.startTime) - new Date(b.startTime));
      
      setSchedules(allSchedules);
    } catch (e) {
      setError(e.message || "Failed to load schedule");
      console.error("Load schedule error:", e);
    } finally {
      setLoading(false);
    }
  }

  function formatDateTime(dateTimeString) {
    if (!dateTimeString) return 'Not specified';
    try {
      const date = new Date(dateTimeString);
      return date.toLocaleString();
    } catch {
      return dateTimeString;
    }
  }

  function isUpcoming(startTime) {
    if (!startTime) return false;
    try {
      const start = new Date(startTime);
      const now = new Date();
      return start > now;
    } catch {
      return false;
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
          onClick={loadMySchedule}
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
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Schedule</h2>
        <p className="text-gray-600">View your upcoming class sessions and schedules</p>
      </div>

      {schedules.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📅</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No scheduled classes</h3>
          <p className="text-gray-600">You need to enroll in courses to see your schedule</p>
        </div>
      ) : (
        <div className="space-y-4">
          {schedules.map((schedule) => (
            <div 
              key={schedule.id} 
              className={`bg-white rounded-lg shadow-md border-l-4 ${
                isUpcoming(schedule.startTime) 
                  ? 'border-l-blue-500' 
                  : 'border-l-gray-400'
              }`}
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {schedule.topic}
                    </h3>
                    <p className="text-gray-600 text-sm mb-2">
                      Course: {schedule.courseTitle}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    {isUpcoming(schedule.startTime) && (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        Upcoming
                      </span>
                    )}
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800">
                      {schedule.courseId}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-500 mb-4">
                  <div>
                    <span className="font-medium">Start Time:</span>
                    <div className="text-gray-900">{formatDateTime(schedule.startTime)}</div>
                  </div>
                  <div>
                    <span className="font-medium">End Time:</span>
                    <div className="text-gray-900">{formatDateTime(schedule.endTime)}</div>
                  </div>
                  <div>
                    <span className="font-medium">Duration:</span>
                    <div className="text-gray-900">
                      {schedule.startTime && schedule.endTime ? 
                        `${Math.round((new Date(schedule.endTime) - new Date(schedule.startTime)) / (1000 * 60))} minutes` 
                        : 'Not specified'
                      }
                    </div>
                  </div>
                </div>

                {schedule.meetingLink && (
                  <div className="mb-4">
                    <span className="font-medium text-sm text-gray-500">Meeting Link:</span>
                    <a 
                      href={schedule.meetingLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="block text-blue-600 hover:text-blue-800 underline text-sm mt-1"
                    >
                      {schedule.meetingLink}
                    </a>
                  </div>
                )}

                <div className="flex items-center justify-between text-xs text-gray-400">
                  <span>Schedule ID: #{schedule.id}</span>
                  <span>Course ID: #{schedule.courseId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Schedule Summary */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Schedule Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{schedules.length}</div>
            <div className="text-sm text-gray-600">Total Sessions</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {schedules.filter(s => isUpcoming(s.startTime)).length}
            </div>
            <div className="text-sm text-gray-600">Upcoming</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-gray-600">
              {schedules.filter(s => !isUpcoming(s.startTime)).length}
            </div>
            <div className="text-sm text-gray-600">Past</div>
          </div>
        </div>
      </div>
    </div>
  );
}

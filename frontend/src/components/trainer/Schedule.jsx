import React, { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function Schedule() {
  const [items, setItems] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newSchedule, setNewSchedule] = useState({
    courseId: "",
    topic: "",
    startTime: "",
    endTime: "",
    meetingLink: ""
  });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    loadData();
  }, [user]);

  async function loadData() {
    try {
      // Use user from context, or fallback to hardcoded trainer ID for testing
      const userId = user?.id || 1; // Fallback to trainer ID 1
      
      if (!userId) throw new Error("Please log in again.");
      
      // Load courses first
      const cr = await fetch(`/api/courses/user/${userId}`);
      if (!cr.ok) throw new Error("Failed to load courses");
      const coursesData = await cr.json();
      setCourses(coursesData);
      
      // Load schedules for each course
      const all = [];
      for (const c of coursesData) {
        const sr = await fetch(`/api/schedules/course/${c.id}`);
        if (sr.ok) {
          const sList = await sr.json();
          sList.forEach((s) => all.push({
            id: s.id,
            courseTitle: c.title,
            courseId: c.id,
            topic: s.topic,
            startTime: s.startTime,
            endTime: s.endTime,
            meetingLink: s.meetingLink,
            courseId: s.courseId
          }));
        }
      }
      setItems(all);
    } catch (e) {
      setError(e.message || "Error loading schedules");
    } finally {
      setLoading(false);
    }
  }

  async function createSchedule(e) {
    e.preventDefault();
    try {
      const res = await fetch('/api/schedules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newSchedule)
      });
      
      if (!res.ok) throw new Error("Failed to create schedule");
      
      setNewSchedule({ courseId: "", topic: "", startTime: "", endTime: "", meetingLink: "" });
      setShowCreateForm(false);
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error creating schedule");
    }
  }

  async function deleteSchedule(scheduleId) {
    if (!window.confirm("Are you sure you want to delete this schedule?")) return;
    
    try {
      const res = await fetch(`/api/schedules/${scheduleId}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) throw new Error("Failed to delete schedule");
      
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error deleting schedule");
    }
  }

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return 'Not specified';
    try {
      const date = new Date(dateTimeString);
      return date.toLocaleString();
    } catch {
      return dateTimeString;
    }
  };

  if (loading) return <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>;
  
  if (error) return <div className="text-red-600 p-4 bg-red-50 rounded-lg">{error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Course Schedules</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showCreateForm ? 'Cancel' : '+ Add Schedule'}
        </button>
      </div>

      {/* Create Schedule Form */}
      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Schedule</h3>
          <form onSubmit={createSchedule} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                value={newSchedule.courseId}
                onChange={(e) => setNewSchedule({...newSchedule, courseId: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a course</option>
                {courses.map(course => (
                  <option key={course.id} value={course.id}>{course.title}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Topic</label>
              <input
                type="text"
                value={newSchedule.topic}
                onChange={(e) => setNewSchedule({...newSchedule, topic: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Start Time</label>
                <input
                  type="datetime-local"
                  value={newSchedule.startTime}
                  onChange={(e) => setNewSchedule({...newSchedule, startTime: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">End Time</label>
                <input
                  type="datetime-local"
                  value={newSchedule.endTime}
                  onChange={(e) => setNewSchedule({...newSchedule, endTime: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Link</label>
              <input
                type="url"
                value={newSchedule.meetingLink}
                onChange={(e) => setNewSchedule({...newSchedule, meetingLink: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="https://meet.google.com/..."
              />
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Create Schedule
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="bg-gray-500 text-white px-4 py-2 rounded-md hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {items.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📅</div>
          <div>No schedules found.</div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s) => (
            <div key={s.id} className="bg-white p-6 shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {s.topic || 'No Topic'}
                </h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
                    SCHEDULED
                  </span>
                  <button
                    onClick={() => deleteSchedule(s.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <span className="font-medium w-20">ID:</span>
                  <span className="text-gray-800">#{s.id}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Course:</span>
                  <span className="text-gray-800 font-medium">{s.courseTitle}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Course ID:</span>
                  <span className="text-gray-800">#{s.courseId}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Start:</span>
                  <span className="text-gray-800 font-medium">{formatDateTime(s.startTime)}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">End:</span>
                  <span className="text-gray-800 font-medium">{formatDateTime(s.endTime)}</span>
                </div>
              </div>
              
              {s.meetingLink && (
                <div className="pt-3 border-t border-gray-100">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Meeting Link:</span>
                    <div className="mt-1">
                      <a 
                        href={s.meetingLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 underline break-all"
                      >
                        {s.meetingLink}
                      </a>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}



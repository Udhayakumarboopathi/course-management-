import React, { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function Enrollments() {
  const [items, setItems] = useState([]);
  const [courses, setCourses] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newEnrollment, setNewEnrollment] = useState({
    courseId: "",
    userId: "",
    status: "ENROLLED"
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
      
      // Load students
      const studentsRes = await fetch('/api/users');
      if (studentsRes.ok) {
        const studentsData = await studentsRes.json();
        const studentUsers = studentsData.filter(s => s.role === 'STUDENT');
        setStudents(studentUsers);
      }
      
      // Load enrollments for each course
      const all = [];
      for (const c of coursesData) {
        const er = await fetch(`/api/enrollments/course/${c.id}`);
        if (er.ok) {
          const eList = await er.json();
          eList.forEach((e) => all.push({
            id: e.id,
            courseTitle: c.title,
            courseId: c.id,
            userId: e.userId,
            status: e.status,
            enrollmentDate: e.enrollmentDate,
          }));
        }
      }
      setItems(all);
    } catch (e) {
      setError(e.message || "Error loading enrollments");
    } finally {
      setLoading(false);
    }
  }

  async function createEnrollment(e) {
    e.preventDefault();
    try {
      const res = await fetch('/api/enrollments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newEnrollment)
      });
      
      if (!res.ok) throw new Error("Failed to create enrollment");
      
      setNewEnrollment({ courseId: "", userId: "", status: "ENROLLED" });
      setShowCreateForm(false);
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error creating enrollment");
    }
  }

  async function deleteEnrollment(enrollmentId) {
    if (!window.confirm("Are you sure you want to delete this enrollment?")) return;
    
    try {
      const res = await fetch(`/api/enrollments/${enrollmentId}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) throw new Error("Failed to delete enrollment");
      
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error deleting enrollment");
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
        <h2 className="text-2xl font-bold text-gray-800">Course Enrollments</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showCreateForm ? 'Cancel' : '+ Add Enrollment'}
        </button>
      </div>

      {/* Create Enrollment Form */}
      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Enrollment</h3>
          <form onSubmit={createEnrollment} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                value={newEnrollment.courseId}
                onChange={(e) => setNewEnrollment({...newEnrollment, courseId: e.target.value})}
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Student</label>
              <select
                value={newEnrollment.userId}
                onChange={(e) => setNewEnrollment({...newEnrollment, userId: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              >
                <option value="">Select a student</option>
                {students.map(student => (
                  <option key={student.id} value={student.id}>{student.username} ({student.email})</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={newEnrollment.status}
                onChange={(e) => setNewEnrollment({...newEnrollment, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ENROLLED">Enrolled</option>
                <option value="COMPLETED">Completed</option>
                <option value="CANCELLED">Cancelled</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Create Enrollment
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
          <div className="text-4xl mb-2">👥</div>
          <div>No enrollments found.</div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((e) => (
            <div key={e.id} className="bg-white p-6 shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">
                  {e.courseTitle}
                </h3>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    e.status === 'ENROLLED' ? 'bg-green-100 text-green-800' :
                    e.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                    e.status === 'CANCELLED' ? 'bg-red-100 text-red-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {e.status}
                  </span>
                  <button
                    onClick={() => deleteEnrollment(e.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="font-medium w-20">ID:</span>
                  <span className="text-gray-800">#{e.id}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Course ID:</span>
                  <span className="text-gray-800">#{e.courseId}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Student ID:</span>
                  <span className="text-gray-800">#{e.userId}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Enrolled:</span>
                  <span className="text-gray-800 font-medium">
                    {formatDateTime(e.enrollmentDate)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}



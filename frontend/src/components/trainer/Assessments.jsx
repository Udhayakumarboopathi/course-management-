import React, { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function Assessments() {
  const [items, setItems] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAssessment, setNewAssessment] = useState({
    courseId: "",
    title: "",
    description: "",
    totalMarks: 100,
    type: "QUIZ"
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
      
      // Load assessments for each course
      const all = [];
      for (const c of coursesData) {
        const ar = await fetch(`/api/assessments/course/${c.id}`);
        if (ar.ok) {
          const aList = await ar.json();
          aList.forEach((a) => all.push({
            id: a.id,
            courseTitle: c.title,
            courseId: c.id,
            title: a.title ?? a.assessmentTitle ?? `Assessment #${a.id}`,
            description: a.description,
            type: a.type,
            totalMarks: a.totalMarks,
            courseId: a.courseId
          }));
        }
      }
      setItems(all);
    } catch (e) {
      setError(e.message || "Error loading assessments");
    } finally {
      setLoading(false);
    }
  }

  async function createAssessment(e) {
    e.preventDefault();
    try {
      const res = await fetch('/api/assessments', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newAssessment)
      });
      
      if (!res.ok) throw new Error("Failed to create assessment");
      
      setNewAssessment({ courseId: "", title: "", description: "", totalMarks: 100, type: "QUIZ" });
      setShowCreateForm(false);
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error creating assessment");
    }
  }

  async function deleteAssessment(assessmentId) {
    if (!window.confirm("Are you sure you want to delete this assessment?")) return;
    
    try {
      const res = await fetch(`/api/assessments/${assessmentId}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) throw new Error("Failed to delete assessment");
      
      await loadData(); // Reload data
    } catch (e) {
      setError(e.message || "Error deleting assessment");
    }
  }

  if (loading) return <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>;
  
  if (error) return <div className="text-red-600 p-4 bg-red-50 rounded-lg">{error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Course Assessments</h2>
        <button
          onClick={() => setShowCreateForm(!showCreateForm)}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
        >
          {showCreateForm ? 'Cancel' : '+ Add Assessment'}
        </button>
      </div>

      {/* Create Assessment Form */}
      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Assessment</h3>
          <form onSubmit={createAssessment} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
              <select
                value={newAssessment.courseId}
                onChange={(e) => setNewAssessment({...newAssessment, courseId: e.target.value})}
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
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={newAssessment.title}
                onChange={(e) => setNewAssessment({...newAssessment, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={newAssessment.description}
                onChange={(e) => setNewAssessment({...newAssessment, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Total Marks</label>
                <input
                  type="number"
                  value={newAssessment.totalMarks}
                  onChange={(e) => setNewAssessment({...newAssessment, totalMarks: parseInt(e.target.value)})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                  min="1"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                <select
                  value={newAssessment.type}
                  onChange={(e) => setNewAssessment({...newAssessment, type: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="QUIZ">Quiz</option>
                  <option value="ASSIGNMENT">Assignment</option>
                  <option value="PROJECT">Project</option>
                  <option value="TEST">Test</option>
                  <option value="PRACTICAL">Practical</option>
                </select>
              </div>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Create Assessment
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
          <div className="text-4xl mb-2">📝</div>
          <div>No assessments found.</div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((a) => (
            <div key={a.id} className="bg-white p-6 shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">{a.title}</h3>
                <div className="flex gap-2">
                  <span className="px-2 py-1 text-xs font-medium bg-blue-100 text-blue-800 rounded-full">
                    {a.type || 'ASSESSMENT'}
                  </span>
                  <button
                    onClick={() => deleteAssessment(a.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600 mb-4">
                <div className="flex items-center">
                  <span className="font-medium w-20">ID:</span>
                  <span className="text-gray-800">#{a.id}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Course:</span>
                  <span className="text-gray-800 font-medium">{a.courseTitle}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Course ID:</span>
                  <span className="text-gray-800">#{a.courseId}</span>
                </div>
                
                {a.totalMarks && (
                  <div className="flex items-center">
                    <span className="font-medium w-20">Total Marks:</span>
                    <span className="text-gray-800 font-semibold">{a.totalMarks}</span>
                  </div>
                )}
              </div>
              
              {a.description && (
                <div className="pt-3 border-t border-gray-100">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Description:</span>
                    <div className="mt-1 text-gray-700 line-clamp-3">{a.description}</div>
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



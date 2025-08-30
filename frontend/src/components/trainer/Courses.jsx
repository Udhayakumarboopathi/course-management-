import React, { useEffect, useState, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newCourse, setNewCourse] = useState({
    title: "",
    description: "",
    status: "ACTIVE"
  });
  const { user } = useContext(AuthContext);

  useEffect(() => {
    console.log("Courses useEffect triggered, user:", user);
    loadCourses();
  }, [user]);



  async function loadCourses() {
    try {
      setLoading(true);
      setError(""); // Clear previous errors
      
      // Use user from context, or fallback to hardcoded trainer ID for testing
      const userId = user?.id || 1; // Fallback to trainer ID 1
      
      console.log("Loading courses for user ID:", userId);
      
      if (!userId) {
        setError("Please log in again.");
        setLoading(false);
        return;
      }
      
      // First try to get courses by user ID (backend resolves trainer)
      try {
        console.log("Trying to get courses by user ID:", userId);
        const res = await fetch(`/api/courses/user/${userId}`);
        console.log("Response status:", res.status);
        
        if (res.ok) {
          const data = await res.json();
          console.log("Courses data received:", data);
          setCourses(Array.isArray(data) ? data : []);
          setError(""); // Clear any errors
          return;
        } else {
          const errorText = await res.text();
          console.error("Failed to get courses by user ID. Status:", res.status, "Error:", errorText);
        }
      } catch (e) {
        console.warn('Failed to get courses by user ID:', e);
      }
      
      // Fallback: try to get trainer ID first, then get courses
      try {
        console.log("Trying to get trainer ID for user:", userId);
        const trainerRes = await fetch(`/api/trainers/user/${userId}`);
        console.log("Trainer response status:", trainerRes.status);
        
        if (trainerRes.ok) {
          const trainer = await trainerRes.json();
          console.log("Trainer data:", trainer);
          
          const coursesRes = await fetch(`/api/courses/trainer/${trainer.id}`);
          console.log("Courses by trainer response status:", coursesRes.status);
          
          if (coursesRes.ok) {
            const data = await coursesRes.json();
            console.log("Courses by trainer data:", data);
            setCourses(Array.isArray(data) ? data : []);
            setError(""); // Clear any errors
            return;
          } else {
            const errorText = await coursesRes.text();
            console.error("Failed to get courses by trainer. Status:", coursesRes.status, "Error:", errorText);
          }
        } else {
          const errorText = await trainerRes.text();
          console.error("Failed to get trainer. Status:", trainerRes.status, "Error:", errorText);
        }
      } catch (e) {
        console.warn('Failed to get courses by trainer ID:', e);
      }
      
      // Final fallback: try to get all courses
      try {
        console.log("Trying to get all courses");
        const res = await fetch(`/api/courses`);
        console.log("All courses response status:", res.status);
        
        if (res.ok) {
          const data = await res.json();
          console.log("All courses data:", data);
          setCourses(Array.isArray(data) ? data : []);
          setError(""); // Clear any errors
          return;
        } else {
          const errorText = await res.text();
          console.error("Failed to get all courses. Status:", res.status, "Error:", errorText);
        }
      } catch (e) {
        console.warn('Failed to get all courses:', e);
      }
      
      // If we get here, all attempts failed
      setError("Unable to load courses. Please check if the backend server is running and try again.");
      console.error("All course loading attempts failed");
    } catch (e) {
      console.error("Error in loadCourses:", e);
      setError("Error loading courses: " + e.message);
    } finally {
      setLoading(false);
    }
  }

  async function createCourse(e) {
    e.preventDefault();
    try {
      const userId = user?.id || 1;
      
      // Validate required fields
      if (!newCourse.title || !newCourse.description) {
        setError("Title and description are required");
        return;
      }
      
      // First, get the trainer ID for this user
      let trainerId = userId;
      try {
        const trainerRes = await fetch(`/api/trainers/user/${userId}`);
        if (trainerRes.ok) {
          const trainer = await trainerRes.json();
          trainerId = trainer.id;
        } else {
          console.warn('Could not get trainer ID, using user ID as fallback');
        }
      } catch (err) {
        console.warn('Error getting trainer ID:', err);
      }
      
      const res = await fetch('/api/courses', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: newCourse.title,
          description: newCourse.description,
          status: newCourse.status || "ACTIVE",
          trainerId: trainerId
        })
      });
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error('Server response:', errorText);
        throw new Error(`Failed to create course: ${errorText}`);
      }
      
      const createdCourse = await res.json();
      console.log('Course created successfully:', createdCourse);
      
      setNewCourse({ title: "", description: "", status: "ACTIVE" });
      setShowCreateForm(false);
      setError(""); // Clear any previous errors
      await loadCourses(); // Reload courses
    } catch (e) {
      console.error('Error creating course:', e);
      setError(e.message || "Error creating course");
    }
  }

  async function deleteCourse(courseId) {
    if (!window.confirm("Are you sure you want to delete this course?")) return;
    
    try {
      const res = await fetch(`/api/courses/${courseId}`, {
        method: 'DELETE'
      });
      
      if (!res.ok) throw new Error("Failed to delete course");
      
      await loadCourses(); // Reload courses
    } catch (e) {
      setError(e.message || "Error deleting course");
    }
  }

  if (loading) return <div className="flex justify-center items-center p-8">
    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
  </div>;
  
  if (error) return <div className="text-red-600 p-4 bg-red-50 rounded-lg">{error}</div>;

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Your Courses</h2>
        <div className="flex gap-2">
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            {showCreateForm ? 'Cancel' : '+ Add Course'}
          </button>
        </div>
      </div>

      {/* Create Course Form */}
      {showCreateForm && (
        <div className="bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-6">
          <h3 className="text-lg font-semibold mb-4">Create New Course</h3>
          <form onSubmit={createCourse} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={newCourse.title}
                onChange={(e) => setNewCourse({...newCourse, title: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea
                value={newCourse.description}
                onChange={(e) => setNewCourse({...newCourse, description: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                rows="3"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select
                value={newCourse.status}
                onChange={(e) => setNewCourse({...newCourse, status: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="ACTIVE">Active</option>
                <option value="INACTIVE">Inactive</option>
                <option value="COMPLETED">Completed</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
              >
                Create Course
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

      {courses.length === 0 ? (
        <div className="text-center py-8 text-gray-500">
          <div className="text-4xl mb-2">📚</div>
          <div>No courses found.</div>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((course) => (
            <div key={course.id} className="bg-white p-6 shadow-lg rounded-lg border border-gray-200 hover:shadow-xl transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-lg font-semibold text-gray-800 truncate">{course.title}</h3>
                <div className="flex gap-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    course.status === 'ACTIVE' ? 'bg-green-100 text-green-800' :
                    course.status === 'COMPLETED' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {course.status}
                  </span>
                  <button
                    onClick={() => deleteCourse(course.id)}
                    className="text-red-600 hover:text-red-800 text-sm font-medium"
                  >
                    Delete
                  </button>
                </div>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <div className="flex items-center">
                  <span className="font-medium w-20">ID:</span>
                  <span className="text-gray-800">#{course.id}</span>
                </div>
                
                <div className="flex items-start">
                  <span className="font-medium w-20">Description:</span>
                  <span className="text-gray-800 line-clamp-3">{course.description || 'No description available'}</span>
                </div>
                
                <div className="flex items-center">
                  <span className="font-medium w-20">Trainer ID:</span>
                  <span className="text-gray-800">#{course.trainerId}</span>
                </div>
                
                {course.createdAt && (
                  <div className="flex items-center">
                    <span className="font-medium w-20">Created:</span>
                    <span className="text-gray-800">
                      {new Date(course.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}



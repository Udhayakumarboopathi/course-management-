import React, { useState, useEffect, useContext } from "react";
import AuthContext from "../../context/AuthContext";

export default function MyAssessments() {
  const [assessments, setAssessments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const { user } = useContext(AuthContext);
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };

  useEffect(() => {
    loadMyAssessments();
  }, []);

  async function loadMyAssessments() {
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
      
      // Get assessments for each enrolled course
      const allAssessments = [];
      for (const enrollment of enrollments) {
                 try {
           const assessmentsResponse = await fetch(`/api/assessments/course/${enrollment.courseId}`);
           if (assessmentsResponse.ok) {
             const courseAssessments = await assessmentsResponse.json();
             
             // Get course details
             const courseResponse = await fetch(`/api/courses/${enrollment.courseId}`);
             if (courseResponse.ok) {
               const course = await courseResponse.json();
               
               // Add course info to each assessment
               courseAssessments.forEach(assessment => {
                 allAssessments.push({
                   ...assessment,
                   courseTitle: course.title,
                   courseId: course.id,
                   enrollmentStatus: enrollment.status
                 });
               });
             } else {
               console.warn(`Failed to load course ${enrollment.courseId}: ${courseResponse.status}`);
             }
           } else {
             console.warn(`Failed to load assessments for course ${enrollment.courseId}: ${assessmentsResponse.status}`);
           }
         } catch (e) {
           console.warn(`Failed to load assessments for course ${enrollment.courseId}:`, e);
         }
      }

      setAssessments(allAssessments);
    } catch (e) {
      setError(e.message || "Failed to load assessments");
      console.error("Load assessments error:", e);
    } finally {
      setLoading(false);
    }
  }

  function startAssessment(assessment) {
    setSelectedAssessment(assessment);
    setAnswers({});
  }

  function handleAnswerChange(questionId, answer) {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  }

  async function submitAssessment() {
    try {
      setSubmitting(true);

      // Validate that we have answers
      if (Object.keys(answers).length === 0) {
        throw new Error("Please answer at least one question before submitting");
      }

      // Simulate assessment submission
      // In a real app, you'd send answers to the backend
      const submissionData = {
        assessmentId: selectedAssessment.id,
        studentId: currentUser.id,
        answers: answers,
        submittedAt: new Date().toISOString()
      };

      console.log("Submitting assessment:", submissionData);

      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      alert("Assessment submitted successfully!");
      setSelectedAssessment(null);
      setAnswers({});
      
      // Reload assessments to show updated status
      await loadMyAssessments();
    } catch (e) {
      alert("Failed to submit assessment: " + e.message);
      console.error("Submit assessment error:", e);
    } finally {
      setSubmitting(false);
    }
  }

  function closeAssessment() {
    setSelectedAssessment(null);
    setAnswers({});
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
          onClick={loadMyAssessments}
          className="ml-4 text-blue-600 hover:text-blue-800 underline"
        >
          Retry
        </button>
      </div>
    );
  }

  if (selectedAssessment) {
    return (
      <div className="bg-white rounded-lg shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Taking Assessment</h2>
          <button
            onClick={closeAssessment}
            className="text-gray-500 hover:text-gray-700"
          >
            ✕ Close
          </button>
        </div>

        <div className="mb-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-2">
            {selectedAssessment.title}
          </h3>
          <p className="text-gray-600 mb-4">{selectedAssessment.description}</p>
          
          <div className="grid grid-cols-2 gap-4 text-sm text-gray-500 mb-4">
            <div>
              <span className="font-medium">Course:</span> {selectedAssessment.courseTitle}
            </div>
            <div>
              <span className="font-medium">Total Marks:</span> {selectedAssessment.totalMarks}
            </div>
            <div>
              <span className="font-medium">Type:</span> {selectedAssessment.type}
            </div>
            <div>
              <span className="font-medium">Assessment ID:</span> #{selectedAssessment.id}
            </div>
          </div>
        </div>

        {/* Assessment Questions - Simulated */}
        <div className="space-y-6 mb-6">
          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Question 1</h4>
            <p className="text-gray-700 mb-3">
              What is the main principle of Object-Oriented Programming?
            </p>
            <div className="space-y-2">
              {['Encapsulation', 'Inheritance', 'Polymorphism', 'All of the above'].map((option, index) => (
                <label key={index} className="flex items-center">
                  <input
                    type="radio"
                    name="q1"
                    value={option}
                    onChange={(e) => handleAnswerChange('q1', e.target.value)}
                    className="mr-2"
                  />
                  {option}
                </label>
              ))}
            </div>
          </div>

          <div className="border border-gray-200 rounded-lg p-4">
            <h4 className="font-medium text-gray-900 mb-3">Question 2</h4>
            <p className="text-gray-700 mb-3">
              Explain the concept of multithreading in Java.
            </p>
            <textarea
              placeholder="Type your answer here..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows="4"
              onChange={(e) => handleAnswerChange('q2', e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <button
            onClick={closeAssessment}
            className="px-6 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={submitAssessment}
            disabled={submitting}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {submitting ? (
              <span className="flex items-center">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Submitting...
              </span>
            ) : (
              "Submit Assessment"
            )}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">My Assessments</h2>
        <p className="text-gray-600">View and take assessments for your enrolled courses</p>
      </div>

      {assessments.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">📝</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No assessments available</h3>
          <p className="text-gray-600">You need to enroll in courses to see assessments</p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {assessments.map((assessment) => (
            <div key={assessment.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200">
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900 truncate">
                    {assessment.title}
                  </h3>
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    {assessment.type}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4 overflow-hidden" style={{ display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical' }}>
                  {assessment.description || "No description available"}
                </p>

                <div className="space-y-2 text-sm text-gray-500 mb-4">
                  <div className="flex items-center">
                    <span className="font-medium w-20">Course:</span>
                    <span className="truncate">{assessment.courseTitle}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Marks:</span>
                    <span>{assessment.totalMarks}</span>
                  </div>
                  <div className="flex items-center">
                    <span className="font-medium w-20">Status:</span>
                    <span className="capitalize">{assessment.enrollmentStatus?.toLowerCase()}</span>
                  </div>
                </div>

                <button
                  onClick={() => startAssessment(assessment)}
                  className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                >
                  Take Assessment
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Assessment Summary */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Assessment Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-600">{assessments.length}</div>
            <div className="text-sm text-gray-600">Total Assessments</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-green-600">
              {assessments.filter(a => a.type === 'QUIZ').length}
            </div>
            <div className="text-sm text-gray-600">Quizzes</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-purple-600">
              {assessments.filter(a => a.type === 'ASSIGNMENT').length}
            </div>
            <div className="text-sm text-gray-600">Assignments</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useContext, useEffect } from "react";
import AuthContext from "../../context/AuthContext";
import AvailableCourses from "./AvailableCourses";
import MyEnrollments from "./MyEnrollments";
import MyAssessments from "./MyAssessments";
import MySchedule from "./MySchedule";
import StudentProfile from "./StudentProfile";

export default function StudentDashboard() {
  const [activeTab, setActiveTab] = useState("courses");
  const [isLoading, setIsLoading] = useState(false);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const { user } = useContext(AuthContext);
  
  // Fallback user object if context is not available
  const currentUser = user || { id: 3, username: "student3", role: "STUDENT" };
  
  // Set initial loading to false after component mounts
  useEffect(() => {
    const timer = setTimeout(() => setIsInitialLoading(false), 500);
    return () => clearTimeout(timer);
  }, []);
  
  const handleTabChange = (tabId) => {
    if (tabId === activeTab) return; // Don't reload if same tab
    
    setIsLoading(true);
    setActiveTab(tabId);
    // Simulate loading time for tab switch
    setTimeout(() => setIsLoading(false), 200);
  };

  const tabs = [
    { id: "courses", label: "Available Courses", icon: "📚" },
    { id: "enrollments", label: " My Enrollments", icon: "👥" },
    { id: "assessments", label: " My Assessments", icon: "📝" },
    { id: "schedule", label: " My Schedule", icon: "📅" },
    { id: "profile", label: " My Profile", icon: "👤" }
  ];

  const renderContent = () => {
    try {
      switch (activeTab) {
        case "courses":
          return <AvailableCourses onEnrollmentChange={() => setActiveTab("enrollments")} />;
        case "enrollments":
          return <MyEnrollments />;
        case "assessments":
          return <MyAssessments />;
        case "schedule":
          return <MySchedule />;
        case "profile":
          return <StudentProfile />;
        default:
          return <AvailableCourses onEnrollmentChange={() => setActiveTab("enrollments")} />;
      }
    } catch (error) {
      console.error("Error rendering content:", error);
      return (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">⚠️</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">Something went wrong</h3>
          <p className="text-gray-600 mb-4">An error occurred while loading this section</p>
          <button
            onClick={() => window.location.reload()}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Reload Page
          </button>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Student Dashboard</h1>
              <p className="text-gray-600">Welcome back, {currentUser.username}!</p>
            </div>
            <div className="flex items-center space-x-4">
              <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                {currentUser.role}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex space-x-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabChange(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-600"
                    : "border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {isInitialLoading ? (
          <div className="flex justify-center items-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Initializing Student Dashboard...</span>
          </div>
        ) : isLoading ? (
          <div className="flex justify-center items-center p-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            <span className="ml-3 text-gray-600">Loading...</span>
          </div>
        ) : (
          renderContent()
        )}
      </div>
    </div>
  );
}

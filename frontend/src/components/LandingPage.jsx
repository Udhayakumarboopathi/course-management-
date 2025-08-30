import React from "react";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import Header from "./Header";

const LandingPage = () => {
  const features = [
    "Industry-leading expert trainers",
    "Hands-on practical projects",
    "Career placement assistance",
    "Flexible learning schedules",
    "Professional certifications",
    "Lifetime access to materials",
  ];

  return (
    <div>
      <Header />
      {/* Hero Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto grid md:grid-cols-2 items-center gap-10 px-6">
          <div>
            <span className="inline-block bg-gradient-to-r from-blue-600 to-yellow-500 text-white text-sm font-semibold px-4 py-1 rounded-full mb-4">
              Professional Training Platform
            </span>

            <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-6">
              Advance Your Career with{" "}
              <span className="text-blue-600">Expert-Led</span>{" "}
              <span className="text-yellow-600">Training</span>
            </h1>

            <p className="text-gray-600 mb-8">
              Join thousands of professionals who have transformed their careers
              through our comprehensive, industry-focused training programs led
              by top experts.
            </p>
{/* 
            <div className="flex space-x-4">
              <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold shadow">
                Start Your Journey →
              </button>
              <button className="border border-gray-300 bg-white px-6 py-3 rounded-lg font-semibold shadow">
                Browse Courses 📖
              </button>
            </div> */}
            
            {/* Role Selection Buttons */}
            <div className="mt-6 flex space-x-4">
              <button 
                onClick={() => window.location.href = '/trainer'}
                className="bg-green-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-green-700 transition-colors"
              >
                🎓 Access Trainer Dashboard
              </button>
              <button 
                onClick={() => window.location.href = '/student'}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-purple-700 transition-colors"
              >
                👨‍🎓 Access Student Dashboard
              </button>
            </div>
          </div>

          {/* Right image */}
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf"
              alt="Training Session"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="courses" className="py-16 bg-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Featured Courses</h2>
          <p className="text-gray-600 mb-12">
            Discover our most popular training programs designed by industry experts
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white shadow-md rounded-xl p-6 text-left">
              <span className="bg-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Web Development
              </span>
              <div className="flex justify-between items-center mt-2">
                <h3 className="text-lg font-semibold">Advanced React Development</h3>
                <span className="text-yellow-500 font-bold">⭐ 4.8</span>
              </div>
              <p className="text-gray-600 mt-2">
                Master modern React patterns, hooks, and performance...
              </p>
              <div className="text-sm text-gray-500 mt-4 space-y-1">
                <p>👤 By Sarah Johnson</p>
                <p>📅 Aug 25, 2024 • ⏳ 8 weeks</p>
                
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-blue-600 font-bold text-lg">₹299</span>
                <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-4 py-2 rounded-lg">
                  View Details
                </button>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-white shadow-md rounded-xl p-6 text-left">
              <span className="bg-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Data Science
              </span>
              <div className="flex justify-between items-center mt-2">
                <h3 className="text-lg font-semibold">Data Science with Python</h3>
                <span className="text-yellow-500 font-bold">⭐ 4.9</span>
              </div>
              <p className="text-gray-600 mt-2">
                Comprehensive course covering data analysis, machine learning, and...
              </p>
              <div className="text-sm text-gray-500 mt-4 space-y-1">
                <p>👤 By Dr. Michael Chen</p>
                <p>📅 Sep 2, 2024 • ⏳ 12 weeks</p>
               
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-blue-600 font-bold text-lg">₹399</span>
                <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-4 py-2 rounded-lg">
                  View Details
                </button>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-white shadow-md rounded-xl p-6 text-left">
              <span className="bg-yellow-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                Cloud Computing
              </span>
              <div className="flex justify-between items-center mt-2">
                <h3 className="text-lg font-semibold">
                  Cloud Architecture Fundamentals
                </h3>
                <span className="text-yellow-500 font-bold">⭐ 4.7</span>
              </div>
              <p className="text-gray-600 mt-2">
                Learn to design and implement scalable cloud solutions using AWS...
              </p>
              <div className="text-sm text-gray-500 mt-4 space-y-1">
                <p>👤 By Alex Rodriguez</p>
                <p>📅 Aug 30, 2024 • ⏳ 6 weeks</p>
                
              </div>
              <div className="mt-4 flex justify-between items-center">
                <span className="text-blue-600 font-bold text-lg">₹349</span>
                <button className="bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-4 py-2 rounded-lg">
                  View Details
                </button>
              </div>
            </div>
          </div>

          <div className="mt-10">
            <button className="border border-gray-300 bg-white px-6 py-3 rounded-lg font-semibold shadow hover:bg-gray-100">
              View All Courses →
            </button>
          </div>
        </div>
      </section>

      {/* Why Choose TrainTrack */}
      <section id="about" className="py-16 bg-gray-50">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Why Choose TrainTrack?
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-12">
            We provide everything you need to excel in your professional development journey
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center space-x-3">
                <CheckCircleIcon className="h-6 w-6 text-green-500" />
                <span className="text-gray-700 font-medium">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-white" id="contact">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto mb-12">
            Have questions or need more information? Fill out the form below and our team will get back to you soon.
          </p>

        
          <form className="max-w-2xl mx-auto bg-gray-50 p-8 rounded-2xl shadow-md space-y-4 text-left">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            ></textarea>
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-yellow-500 text-white px-6 py-3 rounded-lg font-semibold shadow hover:opacity-90"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};

export default LandingPage; 

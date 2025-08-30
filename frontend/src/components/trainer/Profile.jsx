import React, { useState } from "react";

export default function Profile() {
  const [formData, setFormData] = useState({
    professionalName: "John Doe",
    qualifications: "MSc in Computer Science",
    specializations: "Web Development, AI",
    yearsExperience: 5,
    certifications: "AWS, React",
    bio: "Passionate trainer helping students grow.",
    hourlyRate: 50,
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSave = () => {
    console.log("Updated Profile:", formData);
    alert("Profile updated successfully!");
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow">
      <h2 className="text-xl font-bold mb-4">Trainer Profile</h2>
      <form className="space-y-4">
        <input type="text" name="professionalName" value={formData.professionalName} onChange={handleChange} className="w-full border p-2 rounded" />
        <textarea name="qualifications" value={formData.qualifications} onChange={handleChange} className="w-full border p-2 rounded" />
        <textarea name="specializations" value={formData.specializations} onChange={handleChange} className="w-full border p-2 rounded" />
        <input type="number" name="yearsExperience" value={formData.yearsExperience} onChange={handleChange} className="w-full border p-2 rounded" />
        <textarea name="certifications" value={formData.certifications} onChange={handleChange} className="w-full border p-2 rounded" />
        <textarea name="bio" value={formData.bio} onChange={handleChange} className="w-full border p-2 rounded" />
        <input type="number" name="hourlyRate" value={formData.hourlyRate} onChange={handleChange} className="w-full border p-2 rounded" />
        <button type="button" onClick={handleSave} className="bg-indigo-600 text-white px-4 py-2 rounded">Save</button>
      </form>
    </div>
  );
}



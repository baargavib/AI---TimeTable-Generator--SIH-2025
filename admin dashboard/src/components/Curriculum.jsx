// src/pages/Curriculum.jsx
import { useState, useEffect } from "react";

export default function Curriculum() {
  const [courses, setCourses] = useState([]);
  const [formData, setFormData] = useState({
    course_code: "",
    course_title: "",
    credits: "",
    course_type: "",
    program: "",
    semester: "",
  });
  const [editingCourse, setEditingCourse] = useState(null); // track editing course

  const API_URL = "http://127.0.0.1:8000/api/curriculum/";

  // Fetch courses from backend
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setCourses(data))
      .catch((err) => console.error("Error fetching courses:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Add or Update course
  const saveCourse = async () => {
    if (
      formData.course_code &&
      formData.course_title &&
      formData.credits &&
      formData.course_type &&
      formData.program &&
      formData.semester
    ) {
      if (editingCourse) {
        // Update existing course
        const res = await fetch(`${API_URL}${editingCourse.id}/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updated = await res.json();
          setCourses(courses.map((c) => (c.id === updated.id ? updated : c)));
          setEditingCourse(null);
        }
      } else {
        // Add new course
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const newCourse = await res.json();
          setCourses([...courses, newCourse]);
        }
      }

      // Reset form
      setFormData({
        course_code: "",
        course_title: "",
        credits: "",
        course_type: "",
        program: "",
        semester: "",
      });
    }
  };

  // Edit course
  const editCourse = (course) => {
    setEditingCourse(course);
    setFormData({
      course_code: course.course_code,
      course_title: course.course_title,
      credits: course.credits,
      course_type: course.course_type,
      program: course.program,
      semester: course.semester,
    });
  };

  // Delete a course
  const deleteCourse = async (id) => {
    const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
    if (res.ok) {
      setCourses(courses.filter((c) => c.id !== id));
    }
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-semibold mb-2">Curriculum Structure</h2>
      <p className="text-gray-500 mb-6">
        Manage course information. Add, edit, delete, or bulk upload curriculum data.
      </p>

      <div className="border-2 border-dashed border-cyan-400 rounded-xl p-10 text-center text-gray-500 mb-6">
        Drag & Drop CSV files here to upload curriculum in bulk
      </div>

      {/* Form */}
      <div className="flex flex-wrap gap-3 items-center mb-6 bg-white shadow rounded-xl p-4">
        <input
          type="text"
          name="course_code"
          placeholder="Course Code"
          value={formData.course_code}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="course_title"
          placeholder="Course Title"
          value={formData.course_title}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="number"
          name="credits"
          placeholder="Credits"
          value={formData.credits}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 w-24"
        />
        <select
          name="course_type"
          value={formData.course_type}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Type</option>
          <option value="Theory">Theory</option>
          <option value="Practical">Practical</option>
          <option value="Lab">Lab</option>
        </select>
        <select
          name="program"
          value={formData.program}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Program</option>
          <option value="B.Ed">B.Ed</option>
          <option value="B.Sc">B.Sc</option>
          <option value="M.Sc">M.Sc</option>
        </select>
        <select
          name="semester"
          value={formData.semester}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2"
        >
          <option value="">Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
            <option key={sem} value={sem}>
              {sem}
            </option>
          ))}
        </select>
      </div>

      {/* Save / Cancel */}
      <div className="flex gap-3 mb-6">
        <button
          onClick={saveCourse}
          className="flex-1 bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg py-2"
        >
          {editingCourse ? "Update Course" : "Add Course"}
        </button>
        {editingCourse && (
          <button
            onClick={() => {
              setEditingCourse(null);
              setFormData({
                course_code: "",
                course_title: "",
                credits: "",
                course_type: "",
                program: "",
                semester: "",
              });
            }}
            className="flex-1 bg-gray-400 hover:bg-gray-500 text-white rounded-lg py-2"
          >
            Cancel
          </button>
        )}
      </div>

      <input
        type="text"
        placeholder="Search by code or title..."
        className="border rounded-lg px-3 py-2 w-full mb-6"
      />

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-cyan-500 text-white">
              <th className="p-3 text-left">Code</th>
              <th className="p-3 text-left">Title</th>
              <th className="p-3 text-left">Credits</th>
              <th className="p-3 text-left">Type</th>
              <th className="p-3 text-left">Program</th>
              <th className="p-3 text-left">Semester</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((c) => (
              <tr key={c.id} className="odd:bg-white even:bg-gray-100 border-b">
                <td className="p-3">{c.course_code}</td>
                <td className="p-3">{c.course_title}</td>
                <td className="p-3">{c.credits}</td>
                <td className="p-3">{c.course_type}</td>
                <td className="p-3">{c.program}</td>
                <td className="p-3">{c.semester}</td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => editCourse(c)}
                    className="text-green-600 hover:text-green-800"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteCourse(c.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

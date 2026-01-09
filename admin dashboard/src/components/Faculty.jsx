import { useEffect, useState } from "react";

export default function FacultyData() {
  const [faculties, setFaculties] = useState([]);
  const [formData, setFormData] = useState({
    faculty_id: "",
    name: "",
    department: "",
    specialization: "",
    availability: "",
    max_courses: 1,
    preferred_courses: [],
  });
  const [editingId, setEditingId] = useState(null); // Track edit mode

  const API_URL = "http://127.0.0.1:8000/api/faculty/";
  const UPLOAD_URL = "http://127.0.0.1:8000/api/faculty/upload-csv/";

  // Fetch faculty data
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setFaculties(data))
      .catch((err) => console.error("Error fetching faculty:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  // Handle preferred courses as comma-separated string
  const handlePreferredCoursesChange = (e) => {
    setFormData({
      ...formData,
      preferred_courses: e.target.value.split(",").map((c) => c.trim()),
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      faculty_id: "",
      name: "",
      department: "",
      specialization: "",
      availability: "",
      max_courses: 1,
      preferred_courses: [],
    });
    setEditingId(null);
  };

  // Add or Update faculty
  const saveFaculty = async () => {
    if (formData.name && formData.department && formData.availability) {
      if (editingId) {
        // Update existing faculty
        const res = await fetch(`${API_URL}${editingId}/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updatedFaculty = await res.json();
          setFaculties(
            faculties.map((f) => (f.id === editingId ? updatedFaculty : f))
          );
          resetForm();
        }
      } else {
        // Add new faculty
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const newFaculty = await res.json();
          setFaculties([...faculties, newFaculty]);
          resetForm();
        }
      }
    }
  };

  // Delete faculty
  const deleteFaculty = async (id) => {
    const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
    if (res.ok) {
      setFaculties(faculties.filter((f) => f.id !== id));
      if (editingId === id) resetForm();
    }
  };

  // Edit faculty (populate form)
  const editFaculty = (faculty) => {
    setFormData({
      faculty_id: faculty.faculty_id,
      name: faculty.name,
      department: faculty.department,
      specialization: faculty.specialization,
      availability: faculty.availability,
      max_courses: faculty.max_courses,
      preferred_courses: faculty.preferred_courses || [],
    });
    setEditingId(faculty.id);
  };

  // CSV Upload
  const handleCSVUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const form = new FormData();
    form.append("file", file);

    const res = await fetch(UPLOAD_URL, { method: "POST", body: form });
    if (res.ok) {
      const data = await res.json();
      console.log(data.message);
      fetch(API_URL)
        .then((res) => res.json())
        .then((data) => setFaculties(data));
    }
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-semibold mb-2">Faculty Data</h2>
      <p className="text-gray-500 mb-6">
        View, manage, and update all faculty information. Add, edit, delete, or bulk upload.
      </p>

      {/* CSV Upload */}
      <div className="border-2 border-dashed border-cyan-400 rounded-xl p-10 text-center text-gray-500 mb-6">
        Drag & Drop CSV files here to add faculty in bulk
        <input
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
          className="mt-4"
        />
      </div>

      {/* Add / Edit Faculty Form */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          name="faculty_id"
          placeholder="Faculty ID"
          value={formData.faculty_id}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="specialization"
          placeholder="Specialization"
          value={formData.specialization}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="availability"
          placeholder="Availability (e.g., Mon-Fri 9-3)"
          value={formData.availability}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="number"
          name="max_courses"
          placeholder="Max Courses"
          min={1}
          value={formData.max_courses}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="text"
          name="preferred_courses"
          placeholder="Preferred Courses (comma separated)"
          value={formData.preferred_courses.join(", ")}
          onChange={handlePreferredCoursesChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />

        <button
          onClick={saveFaculty}
          className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg px-6 py-2"
        >
          {editingId ? "Update Faculty" : "Add Faculty"}
        </button>
        {editingId && (
          <button
            onClick={resetForm}
            className="bg-gray-400 hover:bg-gray-500 text-white rounded-lg px-6 py-2"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Faculty Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-cyan-500 text-white">
              <th className="p-3 text-left">Faculty ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Specialization</th>
              <th className="p-3 text-left">Availability</th>
              <th className="p-3 text-left">Max Courses</th>
              <th className="p-3 text-left">Preferred Courses</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {faculties.map((faculty) => (
              <tr
                key={faculty.id}
                className="odd:bg-white even:bg-gray-100 border-b"
              >
                <td className="p-3">{faculty.faculty_id}</td>
                <td className="p-3">{faculty.name}</td>
                <td className="p-3">{faculty.department}</td>
                <td className="p-3">{faculty.specialization}</td>
                <td className="p-3">{faculty.availability}</td>
                <td className="p-3">{faculty.max_courses}</td>
                <td className="p-3">{faculty.preferred_courses.join(", ")}</td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => editFaculty(faculty)}
                    className="text-green-600 hover:text-green-800"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteFaculty(faculty.id)}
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

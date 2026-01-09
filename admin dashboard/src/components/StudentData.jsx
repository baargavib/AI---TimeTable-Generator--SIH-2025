// src/pages/StudentData.jsx
import { useEffect, useState } from "react";

export default function StudentData() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    register_number: "",
    name: "",
    department: "",
    year: "",
    program: "",
    electives: [],
    semester: "",
  });
  const [editingStudent, setEditingStudent] = useState(null); // track editing

  const API_URL = "http://127.0.0.1:8000/api/students/";
  const UPLOAD_URL = "http://127.0.0.1:8000/api/students/upload-csv/";

  const programs = ["B.Ed", "M.Ed", "FYUP", "ITEP"];
  const electives = [
    "Teaching Methods",
    "Inclusive Education",
    "Educational Psychology",
    "Curriculum Studies",
  ];
  const coreCourses = {
    "B.Ed": [
      "Philosophy of Education",
      "Pedagogy of School Subjects",
      "Assessment in Education",
    ],
    "M.Ed": [
      "Advanced Research Methods",
      "Educational Administration",
      "Curriculum Development",
    ],
    "FYUP": [
      "Language Across Curriculum",
      "School Internship",
      "Contemporary Issues in Education",
    ],
    "ITEP": [
      "Childhood Studies",
      "Inclusive Pedagogy",
      "School Internship",
    ],
  };

  // Fetch students
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setStudents(data))
      .catch((err) => console.error("Error fetching students:", err));
  }, []);

  // Handle text/select inputs
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle elective checkbox
  const handleElectiveChange = (course) => {
    if (formData.electives.includes(course)) {
      setFormData({
        ...formData,
        electives: formData.electives.filter((c) => c !== course),
      });
    } else {
      setFormData({
        ...formData,
        electives: [...formData.electives, course],
      });
    }
  };

  // Add or Update student
  const saveStudent = async () => {
    if (
      formData.register_number &&
      formData.name &&
      formData.department &&
      formData.year &&
      formData.program &&
      formData.semester
    ) {
      if (editingStudent) {
        // Update
        const res = await fetch(`${API_URL}${editingStudent.id}/`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const updatedStudent = await res.json();
          setStudents(
            students.map((s) =>
              s.id === editingStudent.id ? updatedStudent : s
            )
          );
          setEditingStudent(null);
        }
      } else {
        // Add new
        const res = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (res.ok) {
          const newStudent = await res.json();
          setStudents([...students, newStudent]);
        }
      }

      // Reset form
      setFormData({
        register_number: "",
        name: "",
        department: "",
        year: "",
        program: "",
        electives: [],
        semester: "",
      });
    }
  };

  // Edit student
  const editStudent = (student) => {
    setEditingStudent(student);
    setFormData({
      register_number: student.register_number,
      name: student.name,
      department: student.department,
      year: student.year,
      program: student.program,
      electives: student.electives || [],
      semester: student.semester,
    });
  };

  // Delete student
  const deleteStudent = async (id) => {
    const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
    if (res.ok) {
      setStudents(students.filter((s) => s.id !== id));
    }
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
        .then((data) => setStudents(data));
    }
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-semibold mb-2">Student Data</h2>
      <p className="text-gray-500 mb-6">
        View, manage, and update all student information in your institution.
      </p>

      {/* CSV Upload */}
      <div className="border-2 border-dashed border-cyan-400 rounded-xl p-10 text-center text-gray-500 mb-6">
        Drag & Drop CSV files here to add students in bulk
        <input
          type="file"
          accept=".csv"
          onChange={handleCSVUpload}
          className="mt-4"
        />
      </div>

      {/* Add/Edit Student Form */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          name="register_number"
          placeholder="Register Number"
          value={formData.register_number}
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
        <select
          name="department"
          value={formData.department}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        >
          <option value="">Department</option>
          <option value="Computer Science">Computer Science</option>
          <option value="Mechanical">Mechanical</option>
          <option value="Electrical">Electrical</option>
          <option value="Civil">Civil</option>
        </select>
        <select
          name="year"
          value={formData.year}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        >
          <option value="">Year</option>
          {[1, 2, 3, 4].map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>

        {/* Program */}
        <select
          name="program"
          value={formData.program}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        >
          <option value="">Program</option>
          {programs.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        {/* Semester */}
        <select
          name="semester"
          value={formData.semester}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        >
          <option value="">Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((s) => (
            <option key={s} value={s}>
              Semester {s}
            </option>
          ))}
        </select>

        <button
          onClick={saveStudent}
          className="bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg px-6 py-2"
        >
          {editingStudent ? "Update Student" : "Add Student"}
        </button>

        {editingStudent && (
          <button
            onClick={() => {
              setEditingStudent(null);
              setFormData({
                register_number: "",
                name: "",
                department: "",
                year: "",
                program: "",
                electives: [],
                semester: "",
              });
            }}
            className="bg-gray-400 hover:bg-gray-500 text-white rounded-lg px-6 py-2"
          >
            Cancel
          </button>
        )}
      </div>

      {/* Electives */}
      {formData.program && (
        <div className="mb-6">
          <h3 className="text-lg font-semibold">Electives</h3>
          {electives.map((course) => (
            <label key={course} className="flex items-center space-x-2">
              <input
                type="checkbox"
                checked={formData.electives.includes(course)}
                onChange={() => handleElectiveChange(course)}
              />
              <span>{course}</span>
            </label>
          ))}
        </div>
      )}

      {/* Core Courses Preview */}
      {formData.program && (
        <div className="mb-6 bg-gray-100 p-3 rounded-lg">
          <h3 className="font-semibold">Core Courses for {formData.program}</h3>
          <ul className="list-disc list-inside">
            {coreCourses[formData.program].map((c, i) => (
              <li key={i}>{c}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Student Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-cyan-500 text-white">
              <th className="p-3 text-left">Register Number</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Year</th>
              <th className="p-3 text-left">Program</th>
              <th className="p-3 text-left">Semester</th>
              <th className="p-3 text-left">Electives</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr
                key={student.id}
                className="odd:bg-white even:bg-gray-100 border-b"
              >
                <td className="p-3">{student.register_number}</td>
                <td className="p-3">{student.name}</td>
                <td className="p-3">{student.department}</td>
                <td className="p-3">{student.year}</td>
                <td className="p-3">{student.program}</td>
                <td className="p-3">{student.semester}</td>
                <td className="p-3">{student.electives?.join(", ")}</td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => editStudent(student)}
                    className="text-green-600 hover:text-green-800"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteStudent(student.id)}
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

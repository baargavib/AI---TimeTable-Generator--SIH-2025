import { useState } from "react";
import * as XLSX from "xlsx";


// Period timings
const periods = {
  1: "8:30-9:20",
  2: "9:30-10:20",
  3: "10:30-11:20",
  4: "11:30-12:00",
  5: "12:35-1:25",
  6: "1:35-2:25",
  7: "2:35-3:05"
};

// Break timings
const breaks = {
  tea: "10:20-10:30",
  lunch: "12:00-12:35"
};

// Days
const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

// Subjects with faculty and type
const subjects = [
  { name: "Computer Networks", faculty: "Ponnuviji", type: "Elective" },
  { name: "Theory of Computations", faculty: "Kathija", type: "Elective" },
  { name: "Embedded System", faculty: "Manimegalai", type: "Elective" },
  { name: "Rest API", faculty: "Gokila", type: "Elective" },
  { name: "Machine Learning", faculty: "Sreelekha", type: "Elective" },
  { name: "Software Testing", faculty: "Shameen", type: "Elective" },
  { name: "Educational Psychology", faculty: "Prof. Rao", type: "Core" },
  { name: "Teaching Methods", faculty: "Dr. Sharma", type: "Core" }
];

// Students with chosen electives
const students = [
  { id: "S001", name: "Anjali", electives: ["Computer Networks", "Theory of Computations"] },
  { id: "S002", name: "Ravi", electives: ["Machine Learning", "Rest API"] },
  { id: "S003", name: "Meena", electives: ["Embedded System", "Software Testing"] }
];

export default function AIGenerator() {
  const [timetable, setTimetable] = useState(null);

  const generateTimetable = () => {
    const tt = {};
    days.forEach(day => {
      tt[day] = {};
      const shuffledSubjects = [...subjects].sort(() => Math.random() - 0.5);
      Object.keys(periods).forEach((p, idx) => {
        tt[day][p] = shuffledSubjects[idx % shuffledSubjects.length];
      });
    });
    setTimetable(tt);
  };

  // ✅ Export timetable to Excel
  const exportToExcel = () => {
    if (!timetable) return;

    const data = [];

    // Header row
    data.push(["Time", ...days]);

    // Period rows
    Object.keys(periods).forEach(period => {
      const row = [periods[period]];
      days.forEach(day => {
        const entry = timetable[day][period];
        if (entry) {
          row.push(`${entry.name} (${entry.faculty})`);
        } else {
          row.push("Free");
        }
      });
      data.push(row);
    });

    // Breaks
    data.push(["Tea Break", ...days.map(() => breaks.tea)]);
    data.push(["Lunch Break", ...days.map(() => breaks.lunch)]);

    // Create sheet
    const ws = XLSX.utils.aoa_to_sheet(data);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Timetable");

    // Trigger download
    XLSX.writeFile(wb, "timetable.xlsx");
  };

  return (
    <div className="p-8 min-h-screen bg-white dark:bg-gray-900">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">EDVANTAGE</h1>
      </header>

      <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">⚡ AI Timetable Generator</h2>

      <div className="flex gap-4 mb-6">
        <button
          onClick={generateTimetable}
          className="bg-cyan-500 hover:bg-cyan-600 text-white px-6 py-3 rounded"
        >
          Generate Timetable
        </button>

        {timetable && (
          <button
            onClick={exportToExcel}
            className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded"
          >
            Export as Excel
          </button>
        )}
      </div>

      {!timetable && (
        <p className="text-gray-500 dark:text-gray-300">
          No timetable generated yet. Click the button above to generate one.
        </p>
      )}

      {timetable && (
        <div className="overflow-x-auto">
          <table className="min-w-full border-collapse border text-sm">
            <thead>
              <tr className="bg-cyan-500 text-white">
                <th className="p-2 border">Time</th>
                {days.map(day => <th key={day} className="p-2 border">{day}</th>)}
              </tr>
            </thead>
            <tbody>
              {Object.keys(periods).map(period => (
                <tr key={period} className="odd:bg-white even:bg-gray-100 dark:even:bg-gray-800">
                  <td className="p-2 border font-semibold">{periods[period]}</td>
                  {days.map(day => {
                    const entry = timetable[day][period];
                    const electiveStudents = students
                      .filter(s => entry.type === "Elective" && s.electives.includes(entry.name))
                      .map(s => s.name);

                    return (
                      <td key={day} className="p-2 border align-top">
                        {entry ? (
                          <div className={`rounded p-1 ${entry.type==="Core"?"bg-blue-100 dark:bg-blue-800":"bg-green-100 dark:bg-green-800"}`}>
                            <div className="font-bold">{entry.name}</div>
                            <div className="text-xs">Faculty: {entry.faculty}</div>
                            {entry.type==="Elective" && electiveStudents.length>0 && (
                              <div className="text-xs">Students: {electiveStudents.join(", ")}</div>
                            )}
                          </div>
                        ) : "Free"}
                      </td>
                    );
                  })}
                </tr>
              ))}
              <tr className="bg-yellow-100 dark:bg-yellow-700">
                <td className="p-2 border font-semibold">Tea Break</td>
                {days.map(day => <td key={day} className="p-2 border text-center">{breaks.tea}</td>)}
              </tr>
              <tr className="bg-yellow-100 dark:bg-yellow-700">
                <td className="p-2 border font-semibold">Lunch Break</td>
                {days.map(day => <td key={day} className="p-2 border text-center">{breaks.lunch}</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

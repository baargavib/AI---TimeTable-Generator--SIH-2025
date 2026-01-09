// src/App.jsx
import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import StudentData from "./components/StudentData";
import Faculty from "./components/Faculty";
import Curriculum from "./components/Curriculum";
import Rooms from "./components/Rooms";
import AiGenerator from "./components/AiGenerator"; // ✅ Make sure this file exists


export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [darkMode, setDarkMode] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "generator": // ✅ AI Generator tab
        return <AiGenerator />;
      case "timetables": // ✅ View previously generated timetables (optional)
        return <Timetable />;
      case "student":
        return <StudentData />;
      case "faculty":
        return <Faculty />;
      case "curriculum":
        return <Curriculum />;
      case "resources":
        return <Rooms />;
      case "profile":
        return <h1 className="text-2xl font-bold">Profile Page</h1>;
      case "settings":
        return <h1 className="text-2xl font-bold">Settings Page</h1>;
      default:
        return <h1 className="text-2xl font-bold">Select a section</h1>;
    }
  };

  return (
    <div className={darkMode ? "dark bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}>
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Main Content */}
        <main className="flex-1 p-6">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-xl font-semibold">EDVANTAGE</h1>
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 rounded-lg bg-cyan-500 hover:bg-cyan-600 text-white"
            >
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>

          {/* Dynamic Page Content */}
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

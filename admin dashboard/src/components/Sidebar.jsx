// src/components/Sidebar.jsx
export default function Sidebar({ activeTab, setActiveTab }) {
  const navItems = [
    { id: "dashboard", label: "Dashboard" },
    { id: "generator", label: "AI Generator" },
    { id: "student", label: "Student Data" },
    { id: "faculty", label: "Faculty Management" },
    { id: "curriculum", label: "Curriculum Structure" },
    { id: "resources", label: "Resources & Rooms" },
    { id: "timetables", label: "Generated Timetables" },
    { id: "reports", label: "Reports & Export" },
  ];

  return (
    <aside className="w-64 bg-gray-100 dark:bg-gray-800 border-r dark:border-gray-700 p-4 flex flex-col justify-between">
      <div>
        <h2 className="text-lg font-bold mb-6 text-cyan-600">EDVANTAGE</h2>
        <nav>
          <ul className="space-y-2">
            {navItems.map((item) => (
              <li key={item.id}>
                <button
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    activeTab === item.id
                      ? "bg-cyan-500 text-white"
                      : "hover:bg-cyan-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Bottom Section */}
      <div className="border-t dark:border-gray-700 pt-4">
        <button
          onClick={() => setActiveTab("profile")}
          className={`w-full text-left px-4 py-2 rounded-lg transition ${
            activeTab === "profile"
              ? "bg-cyan-500 text-white"
              : "hover:bg-cyan-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
          }`}
        >
          Profile
        </button>
        <button
          onClick={() => setActiveTab("settings")}
          className={`w-full text-left px-4 py-2 rounded-lg transition ${
            activeTab === "settings"
              ? "bg-cyan-500 text-white"
              : "hover:bg-cyan-200 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200"
          }`}
        >
          Settings
        </button>
      </div>
    </aside>
  );
}

// src/components/Dashboard.jsx
export default function Dashboard() {
  const stats = [
    { title: "Total Students",value:10 },
    { title: "Total Faculty" ,value:8},
    { title: "Courses",value:8 },
    { title: "Rooms",value:4},
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Dashboard Overview</h1>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, index) => (
          <div
            key={index}
            className="p-6 bg-white dark:bg-gray-800 rounded-2xl shadow hover:shadow-lg transition"
          >
            <h2 className="text-lg font-semibold">{stat.title}</h2>
            <p className="text-2xl font-bold text-cyan-600 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Activity</h2>
        <ul className="space-y-3 text-gray-700 dark:text-gray-300">
          <li>New timetable generated for CSE Batch A</li>
          <li>Faculty data updated</li>
          <li>New course added: Artificial Intelligence</li>
          <li>Room allocation updated</li>
        </ul>
      </div>
    </div>
  );
}

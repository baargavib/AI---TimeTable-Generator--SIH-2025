// src/pages/Rooms.jsx
import { useEffect, useState } from "react";

export default function Rooms() {
  const [rooms, setRooms] = useState([]);
  const [formData, setFormData] = useState({
    room_number: "",
    capacity: "",
    room_type: "",
    availability: true,
    resources: "",
    id: null, // keep track of editing
  });

  const API_URL = "http://127.0.0.1:8000/api/rooms/"; // Django backend endpoint

  // Fetch rooms from backend
  useEffect(() => {
    fetch(API_URL)
      .then((res) => res.json())
      .then((data) => setRooms(data))
      .catch((err) => console.error("Error fetching rooms:", err));
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Add new room
  const addRoom = async () => {
    if (formData.room_number && formData.capacity && formData.room_type) {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const newRoom = await res.json();
        setRooms([...rooms, newRoom]);
        resetForm();
      }
    }
  };

  // Update existing room
  const updateRoom = async () => {
    if (formData.id) {
      const res = await fetch(`${API_URL}${formData.id}/`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const updatedRoom = await res.json();
        setRooms(rooms.map((r) => (r.id === updatedRoom.id ? updatedRoom : r)));
        resetForm();
      }
    }
  };

  // Delete room
  const deleteRoom = async (id) => {
    const res = await fetch(`${API_URL}${id}/`, { method: "DELETE" });
    if (res.ok) {
      setRooms(rooms.filter((room) => room.id !== id));
    }
  };

  // Edit room
  const editRoom = (room) => {
    setFormData({
      id: room.id,
      room_number: room.room_number,
      capacity: room.capacity,
      room_type: room.room_type,
      availability: room.availability,
      resources: room.resources,
    });
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      room_number: "",
      capacity: "",
      room_type: "",
      availability: true,
      resources: "",
      id: null,
    });
  };

  return (
    <div className="flex-1 p-8">
      <h2 className="text-2xl font-semibold mb-2">Rooms Management</h2>
      <p className="text-gray-500 mb-6">
        Manage rooms in your institution. Add, edit, or delete classrooms, labs, and other facilities.
      </p>

      {/* Form */}
      <div className="flex flex-wrap gap-3 mb-6">
        <input
          type="text"
          name="room_number"
          placeholder="Room Number"
          value={formData.room_number}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <input
          type="number"
          name="capacity"
          placeholder="Capacity"
          value={formData.capacity}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 w-32"
        />
        <select
          name="room_type"
          value={formData.room_type}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        >
          <option value="">Room Type</option>
          <option value="CLASSROOM">Classroom</option>
          <option value="LAB">Lab</option>
          <option value="AUDITORIUM">Auditorium</option>
        </select>
        <input
          type="text"
          name="resources"
          placeholder="Resources (comma-separated)"
          value={formData.resources}
          onChange={handleChange}
          className="border rounded-lg px-3 py-2 flex-1"
        />
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            name="availability"
            checked={formData.availability}
            onChange={handleChange}
          />
          Available
        </label>
      </div>

      {/* Add / Update Button */}
      <button
        onClick={formData.id ? updateRoom : addRoom}
        className="w-full bg-cyan-500 hover:bg-cyan-600 text-white rounded-lg py-2 mb-6"
      >
        {formData.id ? "Update Room" : "Add Room"}
      </button>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-cyan-500 text-white">
              <th className="p-3 text-left">Room Number</th>
              <th className="p-3 text-left">Capacity</th>
              <th className="p-3 text-left">Room Type</th>
              <th className="p-3 text-left">Availability</th>
              <th className="p-3 text-left">Resources</th>
              <th className="p-3 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rooms.map((room) => (
              <tr key={room.id} className="odd:bg-white even:bg-gray-100 border-b">
                <td className="p-3">{room.room_number}</td>
                <td className="p-3">{room.capacity}</td>
                <td className="p-3">{room.room_type}</td>
                <td className="p-3">{room.availability ? "✅ Yes" : "❌ No"}</td>
                <td className="p-3">{room.resources}</td>
                <td className="p-3 flex gap-3">
                  <button
                    onClick={() => editRoom(room)}
                    className="text-green-600 hover:text-green-800"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => deleteRoom(room.id)}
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

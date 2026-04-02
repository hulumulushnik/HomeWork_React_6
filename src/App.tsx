import React, { useState, useEffect, useMemo } from "react";
import type { Device } from "./types";
import DeviceCard from "./components/DeviceCard";
import "./App.css"; // Переконайся, що стилі підключені

const App: React.FC = () => {
  const [devices, setDevices] = useState<Device[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  // 1. READ: Завантаження даних з БД
  useEffect(() => {
    fetch("http://localhost:5000/devices")
      .then((res) => res.json())
      .then((data) => setDevices(data))
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  // 2. CREATE: Додавання пристрою
  const addDevice = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newDeviceData = {
      name: formData.get("name") as string,
      zone: formData.get("zone") as string,
      type: formData.get("type") as any,
      description: "Device monitored via <b>Smart System</b>",
    };

    try {
      const response = await fetch("http://localhost:5000/devices", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newDeviceData),
      });
      const savedDevice = await response.json();
      setDevices((prev) => [...prev, savedDevice]); // Immutability
      (e.target as HTMLFormElement).reset();
    } catch (err) {
      console.error("Failed to add device:", err);
    }
  };

  // 3. DELETE: Видалення
  const deleteDevice = async (id: string | number) => {
    try {
      await fetch(`http://localhost:5000/devices/${id}`, { method: "DELETE" });
      setDevices((prev) => prev.filter((d) => d.id !== id));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  // 4. UPDATE: Перемикання статусу
  const toggleStatus = async (id: string | number) => {
    const device = devices.find((d) => d.id === id);
    if (!device) return;

    const newStatus = device.status === "Online" ? "Offline" : "Online";

    try {
      await fetch(`http://localhost:5000/devices/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      setDevices((prev) =>
        prev.map((d) => (d.id === id ? { ...d, status: newStatus } : d)),
      );
    } catch (err) {
      console.error("Status update failed:", err);
    }
  };

  // 5. SEARCH: Фільтрація в реальному часі
  const filteredDevices = useMemo(
    () =>
      devices.filter((d) =>
        d.name.toLowerCase().includes(searchTerm.toLowerCase()),
      ),
    [devices, searchTerm],
  );

  // Розрахунок статистики для Header
  const activeCount = devices.filter((d) => d.status === "Online").length;

  return (
    <div className="app-container">
      {/* --- HEADER --- */}
      <header className="main-header">
        <h1>Smart City Dashboard</h1>
        <div className="stats">
          <span>
            Total: <strong>{devices.length}</strong>
          </span>
          <span>
            Active: <strong style={{ color: "#28a745" }}>{activeCount}</strong>
          </span>
        </div>
      </header>

      {/* --- CONTROL PANEL --- */}
      <section className="control-panel">
        <div className="search-box">
          <input
            type="text"
            placeholder="Search by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <form className="add-device-form" onSubmit={addDevice}>
          <input name="name" placeholder="Device Name" required />
          <input name="zone" placeholder="Zone (e.g. North)" required />
          <select name="type">
            <option value="camera">📹 Camera</option>
            <option value="sensor">🌡️ Sensor</option>
            <option value="lamp">💡 Lamp</option>
          </select>
          <button type="submit">Register Device</button>
        </form>
      </section>

      {/* --- DEVICE LIST --- */}
      <main className="device-list-container">
        {filteredDevices.length > 0 ? (
          <div className="device-grid">
            {filteredDevices.map((device) => (
              <DeviceCard
                key={device.id}
                {...device} // Spread operator
                onDelete={deleteDevice}
                onToggleStatus={toggleStatus}
              />
            ))}
          </div>
        ) : (
          <p className="no-results">
            No devices found. Try a different search term or add a new device.
          </p>
        )}
      </main>
    </div>
  );
};

export default App;

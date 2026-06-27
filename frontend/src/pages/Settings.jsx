import { useState } from "react";
import { toast } from "react-hot-toast";
import DashboardLayout from "../components/layout/DashboardLayout";
import { Settings, Save, RotateCcw } from "lucide-react";

const agents = [
  { code: "AGT-001", name: "Aarav Mehta", status: "BUSY", orders: 3 },
  { code: "AGT-002", name: "Diya Sharma", status: "AVAILABLE", orders: 2 },
  { code: "AGT-003", name: "Kabir Rao", status: "AVAILABLE", orders: 2 },
  { code: "AGT-004", name: "Nisha Patel", status: "AVAILABLE", orders: 1 },
  { code: "AGT-005", name: "Vihaan Iyer", status: "OFFLINE", orders: 0 },
];

export default function SettingsPage() {
  const [apiUrl, setApiUrl] = useState("http://localhost:8080");
  const [refreshInterval, setRefreshInterval] = useState("5000");
  const [theme, setTheme] = useState("light");
  const [notifications, setNotifications] = useState(true);

  const handleSave = () => {
    localStorage.setItem("apiUrl", apiUrl);
    localStorage.setItem("refreshInterval", refreshInterval);
    localStorage.setItem("theme", theme);
    toast.success("Settings saved successfully!");
  };

  const handleReset = () => {
    setApiUrl("http://localhost:8080");
    setRefreshInterval("5000");
    setTheme("light");
    toast.success("Settings reset to defaults!");
  };

  return (
    <DashboardLayout searchValue="" onSearchChange={() => {}} notificationCount={0}>
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-3 mb-8">
          <Settings size={32} className="text-blue-600" />
          <h1 className="text-4xl font-bold text-slate-900">Settings</h1>
        </div>

        {/* System Configuration */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8 mb-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
            System Configuration
          </h2>
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Backend API URL
              </label>
              <input
                type="text"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <p className="text-xs text-slate-500 mt-1">
                Configure the backend API endpoint for the delivery reassignment engine.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Dashboard Refresh Interval (ms)
              </label>
              <input
                type="number"
                value={refreshInterval}
                onChange={(e) => setRefreshInterval(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              />
              <p className="text-xs text-slate-500 mt-1">
                Time interval in milliseconds for automatic dashboard refresh. Default: 5000 (5 seconds)
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Theme
              </label>
              <select
                value={theme}
                onChange={(e) => setTheme(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-900 outline-none transition duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              >
                <option value="light">Light Mode</option>
                <option value="dark">Dark Mode</option>
                <option value="auto">Auto</option>
              </select>
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="notifications"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="w-4 h-4 rounded border-slate-300 text-blue-600"
              />
              <label htmlFor="notifications" className="text-sm font-semibold text-slate-700">
                Enable Desktop Notifications
              </label>
            </div>
          </div>

          <div className="flex gap-3 mt-8">
            <button
              type="button"
              onClick={handleSave}
              className="inline-flex items-center gap-2 rounded-2xl bg-blue-600 px-6 py-3 text-white font-semibold shadow-md transition hover:bg-blue-700"
            >
              <Save size={20} />
              Save Settings
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3 text-slate-700 font-semibold transition hover:bg-slate-50"
            >
              <RotateCcw size={20} />
              Reset to Defaults
            </button>
          </div>
        </div>

        {/* Delivery Agents Information */}
        <div className="bg-white rounded-3xl shadow-lg border border-slate-200 p-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
            <div className="w-2 h-2 bg-green-600 rounded-full"></div>
            Registered Delivery Agents
          </h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {agents.map((agent) => (
              <div
                key={agent.code}
                className="rounded-2xl border border-slate-200 p-5 hover:shadow-lg transition"
              >
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-bold text-slate-900">{agent.name}</h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      agent.status === "AVAILABLE"
                        ? "bg-green-100 text-green-700"
                        : agent.status === "BUSY"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {agent.status}
                  </span>
                </div>
                <p className="text-sm text-slate-600 mb-3">Code: {agent.code}</p>
                <div className="bg-slate-50 rounded-xl p-3 text-center">
                  <p className="text-xs text-slate-600">Active Orders</p>
                  <p className="text-2xl font-bold text-slate-900">{agent.orders}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* About Section */}
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-3xl border border-blue-200 p-8 mt-8">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">About This System</h2>
          <div className="space-y-3 text-slate-700">
            <p>
              <span className="font-semibold">System Name:</span> Delivery Reassignment Engine
            </p>
            <p>
              <span className="font-semibold">Backend:</span> Spring Boot 3 with AI Enabled Routing
            </p>
            <p>
              <span className="font-semibold">Version:</span> 1.0.0
            </p>
            <p>
              <span className="font-semibold">Purpose:</span> Automated delivery agent reassignment and
              AI-driven route optimization for logistics management.
            </p>
            <p className="text-sm text-slate-600 mt-4">
              This system monitors delivery partners and automatically triggers AI-powered reassignment
              suggestions when agents go offline or status changes occur.
            </p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

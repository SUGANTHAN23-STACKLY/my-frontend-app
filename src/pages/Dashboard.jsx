import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

function Dashboard() {
  const navigate = useNavigate();

  const context = useContext(AppContext) || {};

  const {
    user,
    darkMode = false,
    setDarkMode = () => {},
    apiMessage = ""
  } = context;

  const [time, setTime] = useState("");

  /* LIVE CLOCK */
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit"
        })
      );
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  /* THEME LOAD */
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme === "dark") setDarkMode(true);
    } catch (e) {}
  }, [setDarkMode]);

  /* THEME SAVE */
  useEffect(() => {
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch (e) {}
  }, [darkMode]);

  const logout = () => {
    try {
      localStorage.removeItem("token");
    } catch (e) {}

    navigate("/");
  };

  const cardStyle = darkMode
    ? "bg-gray-800 text-white"
    : "bg-white text-black";

  return (
    <div
      className={`min-h-screen flex flex-col md:flex-row ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* SIDEBAR */}
      <div
        className={`w-full md:w-64 p-6 ${
          darkMode ? "bg-gray-800" : "bg-white shadow-lg"
        }`}
      >
        <h1 className="text-2xl font-bold mb-8">🚀 Admin Panel</h1>

        <ul className="space-y-4 font-medium">
          <li onClick={() => navigate("/dashboard")}>Dashboard</li>
          <li onClick={() => navigate("/users")}>Users</li>
          <li onClick={() => navigate("/profile/1")}>Profile</li>
          <li onClick={logout} className="text-red-500">
            Logout
          </li>
        </ul>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-4 sm:p-8">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold">
              Welcome Back 👋
            </h2>
            <p className="text-sm opacity-70">{time}</p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl"
          >
            Toggle Theme
          </button>
        </div>

        {/* CARD */}
        <div className={`p-6 rounded-2xl shadow-md mb-8 ${cardStyle}`}>
          <h3 className="text-xl font-bold mb-2">
            Hello {user?.name || "User"}
          </h3>
          <p>Email: {user?.email || "Not Available"}</p>
          <p className="text-green-500 mt-2">
            {apiMessage || "Dashboard Loaded"}
          </p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
import { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify"; // ✅ ADD THIS

function Home() {
  const navigate = useNavigate();

  const { user, darkMode, setDarkMode } = useContext(AppContext);

  const [time, setTime] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ✅ STEP 3: TOAST TEST (TEMPORARY DEBUG)
  useEffect(() => {
    toast.success("Toast Working 🚀");
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div
      className={`min-h-screen ${
        darkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-black"
      }`}
    >
      {/* Navbar */}
      <div
        className={`flex flex-col md:flex-row justify-between items-center gap-4 px-4 sm:px-8 py-4 shadow ${
          darkMode ? "bg-gray-800" : "bg-white"
        }`}
      >
        <h1 className="text-2xl font-bold">My App</h1>

        <div className="flex flex-wrap justify-center gap-3 sm:gap-5">
          <button onClick={() => navigate("/users")}>Users</button>
          <button onClick={() => navigate("/profile/1")}>Profile</button>
          <button onClick={() => navigate("/dashboard")}>Dashboard</button>

          <button onClick={logout} className="text-red-500">
            Logout
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-8">
        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold">
              Welcome Back 👋
            </h2>

            <p className="mt-2">{user?.name}</p>

            <p className="text-sm opacity-70">{time}</p>
          </div>

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="bg-blue-600 text-white px-5 py-2 rounded-xl h-fit"
          >
            {darkMode ? "☀ Light" : "🌙 Dark"}
          </button>
        </div>

        <div
          className={`rounded-2xl shadow-md p-6 ${
            darkMode ? "bg-gray-800" : "bg-white"
          }`}
        >
          <h3 className="text-2xl font-bold mb-3">Home Page</h3>
          <p>Fully responsive for all devices.</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
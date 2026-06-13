import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import { ThemeContext } from "../context/ThemeContext";

export default function Settings() {

  const navigate = useNavigate();

  const { theme, setTheme, themes } =
    useContext(ThemeContext);

  const [notifications, setNotifications] =
    useState(true);

  const [name, setName] =
    useState("Manashree");

  const [email, setEmail] =
    useState("manashree@example.com");

  const handleSaveProfile = () => {

    localStorage.setItem(
      "profileName",
      name
    );

    localStorage.setItem(
      "profileEmail",
      email
    );

    alert("Profile Saved Successfully!");
  };

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <div className="flex">

      <Sidebar />

      <div
        className={`
        flex-1
        min-h-screen
        p-10
        text-white
        ${themes[theme].bg}
        `}
      >

        <h1 className="text-5xl font-bold mb-10">
          ⚙ Settings
        </h1>

        {/* Profile */}

        <div
          className={`
          ${themes[theme].card}
          p-6
          rounded-3xl
          mb-8
          `}
        >

          <h2 className="text-2xl mb-5">
            👤 Profile
          </h2>

          <div className="flex flex-col gap-4">

            <input
              type="text"
              value={name}
              onChange={(e) =>
                setName(e.target.value)
              }
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              "
            />

            <input
              type="email"
              value={email}
              onChange={(e) =>
                setEmail(e.target.value)
              }
              className="
              w-full
              p-4
              rounded-xl
              bg-slate-800
              "
            />

          </div>

          <button
            onClick={handleSaveProfile}
            className="
            mt-5
            bg-green-600
            px-6
            py-3
            rounded-xl
            hover:bg-green-700
            "
          >
            Save Profile
          </button>

        </div>

        {/* Theme Selection */}

        <div
          className={`
          ${themes[theme].card}
          p-6
          rounded-3xl
          mb-8
          `}
        >

          <h2 className="text-2xl mb-5">
            🎨 Choose Theme
          </h2>

          <div className="flex gap-4 flex-wrap">

            <button
              onClick={() =>
                setTheme("purple")
              }
              className="
              bg-purple-600
              px-6
              py-3
              rounded-xl
              "
            >
              🟣 Purple AI
            </button>

            <button
              onClick={() =>
                setTheme("dark")
              }
              className="
              bg-black
              border
              border-gray-500
              px-6
              py-3
              rounded-xl
              "
            >
              ⚫ Dark Pro
            </button>

            <button
              onClick={() =>
                setTheme("blue")
              }
              className="
              bg-blue-600
              px-6
              py-3
              rounded-xl
              "
            >
              🔵 Ocean Blue
            </button>

            <button
              onClick={() =>
                setTheme("pink")
              }
              className="
              bg-pink-600
              px-6
              py-3
              rounded-xl
              "
            >
              🌸 Pink Neon
            </button>

          </div>

        </div>

        {/* Notifications */}

        <div
          className={`
          ${themes[theme].card}
          p-6
          rounded-3xl
          mb-8
          `}
        >

          <h2 className="text-2xl mb-5">
            🔔 Notifications
          </h2>

          <div className="flex justify-between items-center">

            <span>
              Enable Notifications
            </span>

            <button
              onClick={() =>
                setNotifications(
                  !notifications
                )
              }
              className={`
              px-5
              py-2
              rounded-xl
              ${
                notifications
                  ? "bg-green-600"
                  : "bg-red-600"
              }
              `}
            >
              {notifications
                ? "ON"
                : "OFF"}
            </button>

          </div>

        </div>

        {/* Account */}

        <div
          className={`
          ${themes[theme].card}
          p-6
          rounded-3xl
          `}
        >

          <h2 className="text-2xl mb-5">
            🚪 Account
          </h2>

          <button
            onClick={handleLogout}
            className="
            bg-red-600
            px-8
            py-3
            rounded-xl
            hover:bg-red-700
            "
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}
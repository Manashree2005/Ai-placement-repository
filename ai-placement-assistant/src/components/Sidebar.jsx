import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";
import {
  FaHome,
  FaUpload,
  FaChartBar,
  FaRoad,
  FaRobot,
  FaClipboardCheck,
  FaCog
} from "react-icons/fa";

import { Link } from "react-router-dom";

export default function Sidebar() {
    const { theme, themes } = useContext(ThemeContext);
  return (
    <div
  className={`
  w-72
  min-h-screen
  text-white
  p-8
  border-r
  border-slate-800
  ${themes[theme].card}
  `}
>
      {/* Logo */}

      <h1 className="text-4xl font-bold mb-12">
        Placement
        <br />
        Assistant
      </h1>

      {/* Navigation */}

      <div className="flex flex-col gap-8 text-xl">

        <Link
          to="/dashboard"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaHome className="text-blue-400 text-2xl" />
          Dashboard
        </Link>

        <Link
          to="/upload"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaUpload className="text-green-400 text-2xl" />
          JD Analyzer
        </Link>

        <Link
          to="/assessment"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaClipboardCheck className="text-yellow-400 text-2xl" />
          Assessment
        </Link>

        <Link
          to="/analytics"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaChartBar className="text-pink-400 text-2xl" />
          Analytics
        </Link>

        <Link
          to="/roadmap"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaRoad className="text-cyan-400 text-2xl" />
          Roadmap
        </Link>

        <Link
          to="/chat"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaRobot className="text-purple-400 text-2xl" />
          AI Assistant
        </Link>

        <Link
          to="/settings"
          className="
          flex
          items-center
          gap-4
          hover:text-indigo-400
          transition-all
          "
        >
          <FaCog className="text-orange-400 text-2xl" />
          Settings
        </Link>

      </div>

      {/* Footer */}

      <div className="absolute bottom-8 text-gray-500 text-sm">
        AI Placement Assistant v1.0
      </div>
    </div>
  );
}
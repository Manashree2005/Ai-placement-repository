import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Landing() {
  return (
    <div
      className="
      min-h-screen
      bg-slate-950
      text-white
      flex
      flex-col
      justify-center
      items-center
      px-6
      "
    >
      {/* Hero Section */}

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="
        text-6xl
        md:text-7xl
        font-bold
        text-center
        "
      >
        AI Placement Assistant
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="
        text-xl
        text-gray-400
        mt-6
        text-center
        max-w-4xl
        "
      >
        Analyze Job Descriptions • Find Skill Gaps •
        Generate Personalized Roadmaps
      </motion.p>

      {/* Buttons */}

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="flex gap-5 mt-10"
      >
        <Link
          to="/signup"
          className="
          bg-indigo-600
          px-8
          py-4
          rounded-xl
          hover:bg-indigo-700
          transition-all
          "
        >
          Get Started
        </Link>

        <Link
          to="/login"
          className="
          border
          border-slate-600
          px-8
          py-4
          rounded-xl
          hover:bg-slate-800
          transition-all
          "
        >
          Login
        </Link>
      </motion.div>

      {/* Feature Cards */}

      <div
        className="
        grid
        md:grid-cols-4
        gap-6
        mt-20
        max-w-6xl
        w-full
        "
      >
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
          bg-slate-900
          p-6
          rounded-2xl
          text-center
          "
        >
          <h3 className="text-4xl mb-3">📄</h3>

          <h2 className="font-bold text-lg">
            JD Analysis
          </h2>

          <p className="text-gray-400 mt-3">
            Upload job descriptions and extract
            required skills automatically.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
          bg-slate-900
          p-6
          rounded-2xl
          text-center
          "
        >
          <h3 className="text-4xl mb-3">📊</h3>

          <h2 className="font-bold text-lg">
            Analytics
          </h2>

          <p className="text-gray-400 mt-3">
            Visualize readiness score and
            skill-gap analysis.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
          bg-slate-900
          p-6
          rounded-2xl
          text-center
          "
        >
          <h3 className="text-4xl mb-3">🗺️</h3>

          <h2 className="font-bold text-lg">
            Roadmap
          </h2>

          <p className="text-gray-400 mt-3">
            Get personalized weekly learning
            plans and recommendations.
          </p>
        </motion.div>

        <motion.div
          whileHover={{ scale: 1.05 }}
          className="
          bg-slate-900
          p-6
          rounded-2xl
          text-center
          "
        >
          <h3 className="text-4xl mb-3">🤖</h3>

          <h2 className="font-bold text-lg">
            AI Assistant
          </h2>

          <p className="text-gray-400 mt-3">
            Ask interview and technical
            questions instantly.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
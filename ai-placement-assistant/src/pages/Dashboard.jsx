import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";

import {
  FaChartLine,
  FaCheckCircle,
  FaExclamationTriangle,
  FaBrain
} from "react-icons/fa";

export default function Dashboard() {

  const analysis = {
    score: 82,
    matchedSkills: 8,
    missingSkills: 2,
    difficulty: "Medium"
  };

  return (
    <div className="flex">

      <Sidebar />

      <div
        className="
        flex-1
        min-h-screen
        bg-slate-950
        text-white
        p-10
        "
      >

        <h1 className="text-5xl font-bold mb-10">
          Welcome Back 👋
        </h1>

        {/* Stats Cards */}

        <div className="grid md:grid-cols-4 gap-6">

          <StatCard
            title="Readiness Score"
            value={`${analysis.score}%`}
            icon={<FaChartLine />}
          />

          <StatCard
            title="Matched Skills"
            value={analysis.matchedSkills}
            icon={<FaCheckCircle />}
          />

          <StatCard
            title="Missing Skills"
            value={analysis.missingSkills}
            icon={<FaExclamationTriangle />}
          />

          <StatCard
            title="Difficulty"
            value={analysis.difficulty}
            icon={<FaBrain />}
          />

        </div>

        {/* Recent Activity */}

        <div
          className="
          mt-10
          bg-slate-900
          p-6
          rounded-2xl
          "
        >

          <h2 className="text-2xl font-bold mb-5">
            Recent Activity
          </h2>

          <div className="space-y-3">

            <p>✅ Amazon SDE JD Uploaded</p>

            <p>✅ Skills Extracted Successfully</p>

            <p>✅ Roadmap Generated</p>

            <p>✅ Analytics Updated</p>

          </div>

        </div>

        {/* Latest Analysis */}

        <div
          className="
          mt-10
          bg-slate-900
          p-6
          rounded-2xl
          "
        >

          <h2 className="text-2xl font-bold mb-5">
            Latest JD Analysis
          </h2>

          <div className="flex flex-wrap gap-3">

            <span className="bg-indigo-600 px-4 py-2 rounded-full">
              Java
            </span>

            <span className="bg-indigo-600 px-4 py-2 rounded-full">
              SQL
            </span>

            <span className="bg-indigo-600 px-4 py-2 rounded-full">
              AWS
            </span>

            <span className="bg-indigo-600 px-4 py-2 rounded-full">
              Docker
            </span>

          </div>

        </div>

        {/* Recommended Actions */}

        <div
          className="
          mt-10
          bg-slate-900
          p-6
          rounded-2xl
          "
        >

          <h2 className="text-2xl font-bold mb-5">
            Recommended Actions
          </h2>

          <ul className="space-y-3">

            <li>📚 Learn Docker Basics</li>

            <li>📚 Practice AWS Services</li>

            <li>📚 Solve 20 DSA Questions</li>

            <li>📚 Attempt Mock Interview</li>

          </ul>

        </div>

      </div>

    </div>
  );
}
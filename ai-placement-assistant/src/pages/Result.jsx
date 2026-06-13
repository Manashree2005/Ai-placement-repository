import { useLocation } from "react-router-dom";
import Sidebar from "../components/Sidebar";

export default function Result() {

const location = useLocation();

const result = location.state || {
score: 82,
difficulty: "Medium",
skills: ["Java", "SQL", "AWS"],
missingSkills: ["Docker", "System Design"]
};

return ( <div className="flex">

```
  <Sidebar />

  <div
    className="
    flex-1
    bg-slate-950
    text-white
    min-h-screen
    p-10
    "
  >

    <h1 className="text-5xl font-bold mb-10">
      📊 Analysis Report
    </h1>

    {/* Score Card */}

    <div
      className="
      bg-slate-900
      p-8
      rounded-3xl
      mb-8
      "
    >

      <h2 className="text-2xl">
        Readiness Score
      </h2>

      <h1
        className="
        text-7xl
        font-bold
        text-green-400
        mt-4
        "
      >
        {result.score}%
      </h1>

      <p className="mt-4 text-xl">
        Difficulty:
        <span className="text-indigo-400 ml-2">
          {result.difficulty}
        </span>
      </p>

    </div>

    {/* Skills Found */}

    <div
      className="
      bg-slate-900
      p-8
      rounded-3xl
      mb-8
      "
    >

      <h2 className="text-3xl mb-6">
        ✅ Skills Found
      </h2>

      <div className="flex flex-wrap gap-3">

        {result.skills.map((skill) => (

          <span
            key={skill}
            className="
            bg-green-600
            px-4
            py-2
            rounded-full
            "
          >
            {skill}
          </span>

        ))}

      </div>

    </div>

    {/* Missing Skills */}

    <div
      className="
      bg-slate-900
      p-8
      rounded-3xl
      mb-8
      "
    >

      <h2 className="text-3xl mb-6">
        ❌ Missing Skills
      </h2>

      <div className="flex flex-wrap gap-3">

        {result.missingSkills.map((skill) => (

          <span
            key={skill}
            className="
            bg-red-600
            px-4
            py-2
            rounded-full
            "
          >
            {skill}
          </span>

        ))}

      </div>

    </div>

    {/* Recommendations */}

    <div
      className="
      bg-slate-900
      p-8
      rounded-3xl
      "
    >

      <h2 className="text-3xl mb-6">
        📚 Recommended Actions
      </h2>

      <ul className="space-y-4 text-lg">

        <li>
          Learn Docker Basics
        </li>

        <li>
          Practice System Design
        </li>

        <li>
          Complete 20 DSA Problems
        </li>

        <li>
          Attempt Mock Interview
        </li>

      </ul>

    </div>

  </div>

</div>


);
}

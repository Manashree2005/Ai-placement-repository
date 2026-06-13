import { Legend } from "recharts";
import Sidebar from "../components/Sidebar";

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
PieChart,
Pie,
Cell,
LineChart,
Line
} from "recharts";

export default function Analytics() {

const skillData = [
{ skill: "Java", score: 90 },
{ skill: "SQL", score: 80 },
{ skill: "AWS", score: 60 },
{ skill: "Docker", score: 30 }
];

const pieData = [
{ name: "Matched", value: 8 },
{ name: "Missing", value: 2 }
];

const progressData = [
{ week: "Week 1", score: 45 },
{ week: "Week 2", score: 60 },
{ week: "Week 3", score: 72 },
{ week: "Week 4", score: 82 }
];

const topicData = [
{ topic: "DSA", score: 85 },
{ topic: "DBMS", score: 70 },
{ topic: "OS", score: 65 },
{ topic: "CN", score: 75 }
];

const readinessData = [
{ name: "Technical", value: 40 },
{ name: "Aptitude", value: 25 },
{ name: "Communication", value: 20 },
{ name: "Projects", value: 15 }
];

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
      📊 Analytics Dashboard
    </h1>

    {/* Readiness Score */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl">
        Readiness Score
      </h2>

      <h1
        className="
        text-6xl
        font-bold
        text-green-400
        mt-3
        "
      >
        82%
      </h1>
    </div>

    {/* Skill Match */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl mb-5">
        Skill Match Analysis
      </h2>

      <BarChart
        width={700}
        height={300}
        data={skillData}
      >
        <XAxis dataKey="skill" />
        <YAxis />
        <Tooltip />
        <Bar
          dataKey="score"
          fill="#6366F1"
        />
      </BarChart>

    </div>

    {/* Skills Overview */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl mb-5">
        Skills Overview
      </h2>

      <PieChart width={500} height={350}>

  <Pie
    data={pieData}
    dataKey="value"
    nameKey="name"
    outerRadius={120}
    label={({ name, percent }) =>
      `${name} ${(percent * 100).toFixed(0)}%`
    }
  >
    <Cell fill="#22C55E" />
    <Cell fill="#EF4444" />
  </Pie>

  <Tooltip />

  <Legend />

</PieChart>

    </div>

    {/* Progress Trend */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl mb-5">
        Progress Trend
      </h2>

      <LineChart
        width={700}
        height={300}
        data={progressData}
      >
        <XAxis dataKey="week" />
        <YAxis />
        <Tooltip />

        <Line
          type="monotone"
          dataKey="score"
          stroke="#22C55E"
          strokeWidth={3}
        />

      </LineChart>

    </div>

    {/* Topic Wise Performance */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl mb-5">
        Topic-wise Performance
      </h2>

      <BarChart
        width={700}
        height={300}
        data={topicData}
      >
        <XAxis dataKey="topic" />
        <YAxis />
        <Tooltip />

        <Bar
          dataKey="score"
          fill="#F59E0B"
        />

      </BarChart>

    </div>

    {/* Readiness Breakdown */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      mb-10
      "
    >
      <h2 className="text-2xl mb-5">
        Interview Readiness Breakdown
      </h2>

      <PieChart
        width={500}
        height={350}
      >
       <Pie
  data={pieData}
  dataKey="value"
  nameKey="name"
  outerRadius={100}
  label={({ name, percent }) =>
    `${name} ${(percent * 100).toFixed(0)}%`
  }
>
  <Cell fill="#22C55E" />
  <Cell fill="#EF4444" />
</Pie>
      </PieChart>

    </div>

    {/* Performance Cards */}

    <div className="grid md:grid-cols-4 gap-6 mb-10">

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3>MCQ Accuracy</h3>
        <h1 className="text-4xl font-bold mt-2">
          88%
        </h1>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3>Coding Score</h3>
        <h1 className="text-4xl font-bold mt-2">
          78%
        </h1>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3>Mock Interviews</h3>
        <h1 className="text-4xl font-bold mt-2">
          12
        </h1>
      </div>

      <div className="bg-slate-900 p-6 rounded-2xl">
        <h3>Roadmap Progress</h3>
        <h1 className="text-4xl font-bold mt-2">
          65%
        </h1>
      </div>

    </div>

    {/* Skill Gap Table */}

    <div
      className="
      bg-slate-900
      p-6
      rounded-2xl
      "
    >

      <h2 className="text-2xl mb-5">
        Skill Gap Analysis
      </h2>

      <table className="w-full">

        <thead>

          <tr className="border-b border-slate-700">

            <th className="text-left py-3">
              Skill
            </th>

            <th className="text-left py-3">
              Status
            </th>

          </tr>

        </thead>

        <tbody>

          <tr>
            <td className="py-3">Java</td>
            <td>✅ Strong</td>
          </tr>

          <tr>
            <td className="py-3">AWS</td>
            <td>⚠ Needs Practice</td>
          </tr>

          <tr>
            <td className="py-3">Docker</td>
            <td>❌ Missing</td>
          </tr>

        </tbody>

      </table>

    </div>

  </div>

</div>


);
}

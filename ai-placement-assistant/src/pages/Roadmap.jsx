import Sidebar from "../components/Sidebar";

export default function Roadmap() {

  const roadmap = [
    {
      week: "Week 1",
      topics: [
        "Docker Basics",
        "AWS Fundamentals"
      ],
      progress: 100,
      status: "Completed"
    },
    {
      week: "Week 2",
      topics: [
        "System Design Basics",
        "REST APIs"
      ],
      progress: 75,
      status: "In Progress"
    },
    {
      week: "Week 3",
      topics: [
        "DSA Practice",
        "Mock Assessment"
      ],
      progress: 30,
      status: "Pending"
    },
    {
      week: "Week 4",
      topics: [
        "Mock Interviews",
        "Resume Revision"
      ],
      progress: 0,
      status: "Pending"
    }
  ];

  return (
    <div className="flex">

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

        <h1 className="text-5xl font-bold mb-3">
          🗺 AI Learning Roadmap
        </h1>

        <p className="text-gray-400 mb-10">
          Personalized roadmap generated from your JD analysis.
        </p>

        <div className="space-y-8">

          {roadmap.map((item) => (

            <div
              key={item.week}
              className="
              bg-slate-900
              p-6
              rounded-3xl
              border
              border-slate-800
              hover:border-indigo-500
              transition-all
              "
            >

              <div className="flex justify-between items-center mb-4">

                <h2 className="text-2xl font-bold">
                  {item.week}
                </h2>

                <span
                  className={`
                  px-4
                  py-2
                  rounded-full
                  text-sm
                  ${
                    item.status === "Completed"
                      ? "bg-green-600"
                      : item.status === "In Progress"
                      ? "bg-yellow-600"
                      : "bg-gray-600"
                  }
                  `}
                >
                  {item.status}
                </span>

              </div>

              <ul className="space-y-3 mb-5">

                {item.topics.map((topic) => (

                  <li key={topic}>
                    📚 {topic}
                  </li>

                ))}

              </ul>

              {/* Progress Bar */}

              <div className="w-full bg-slate-800 rounded-full h-4">

                <div
                  className="
                  bg-indigo-600
                  h-4
                  rounded-full
                  "
                  style={{
                    width: `${item.progress}%`
                  }}
                />

              </div>

              <p className="mt-3 text-indigo-400">
                {item.progress}% Completed
              </p>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}
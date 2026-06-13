import { useState } from "react";
import Sidebar from "../components/Sidebar";

export default function Chatbot() {

  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello! I'm your AI Placement Assistant. Ask me anything about interviews, skills, resumes, or career preparation."
    }
  ]);

  const [input, setInput] = useState("");

  const handleSend = () => {

    if (!input.trim()) return;

    const userMessage = {
      role: "user",
      text: input
    };

    let aiReply = "";

    const text = input.toLowerCase();

    if (text.includes("docker")) {

      aiReply =
        "Docker is a containerization platform. Start with Docker Desktop, learn Images, Containers, Docker Compose, and deploy a simple application.";

    } else if (text.includes("java")) {

      aiReply =
        "For Java interviews focus on OOP, Collections Framework, Multithreading, Exception Handling, Streams API, and Data Structures.";

    } else if (text.includes("sql")) {

      aiReply =
        "Important SQL topics include Joins, Subqueries, Window Functions, Group By, Indexing, and Normalization.";

    } else if (text.includes("aws")) {

      aiReply =
        "Learn EC2, S3, IAM, VPC, Lambda, and CloudWatch. Build small projects and deploy them on AWS.";

    } else if (text.includes("resume")) {

      aiReply =
        "Keep your resume concise. Highlight projects, technical skills, internships, certifications, and measurable achievements.";

    } else if (text.includes("interview")) {

      aiReply =
        "For placements, focus on DSA, DBMS, OS, Computer Networks, Aptitude, Projects, and Communication Skills.";

    } else if (text.includes("react")) {

      aiReply =
        "React interview preparation should include Hooks, Components, State Management, Props, Routing, Context API, and API Integration.";

    } else {

      aiReply =
        "This response will be generated dynamically from the AI backend after integration.";
    }

    setMessages([
      ...messages,
      userMessage,
      {
        role: "ai",
        text: aiReply
      }
    ]);

    setInput("");
  };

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
          🤖 AI Placement Assistant
        </h1>

        <p className="text-gray-400 mb-8">
          Get interview tips, learning guidance, roadmap suggestions and placement preparation help.
        </p>

        {/* Suggested Questions */}

        <div className="flex flex-wrap gap-3 mb-6">

          <button
            onClick={() =>
              setInput("How do I learn Docker?")
            }
            className="
            bg-slate-800
            px-4
            py-2
            rounded-full
            hover:bg-slate-700
            "
          >
            Docker Roadmap
          </button>

          <button
            onClick={() =>
              setInput("Java interview tips")
            }
            className="
            bg-slate-800
            px-4
            py-2
            rounded-full
            hover:bg-slate-700
            "
          >
            Java Interview
          </button>

          <button
            onClick={() =>
              setInput("Resume improvement")
            }
            className="
            bg-slate-800
            px-4
            py-2
            rounded-full
            hover:bg-slate-700
            "
          >
            Resume Tips
          </button>

          <button
            onClick={() =>
              setInput("AWS preparation")
            }
            className="
            bg-slate-800
            px-4
            py-2
            rounded-full
            hover:bg-slate-700
            "
          >
            AWS Preparation
          </button>

        </div>

        {/* Chat Area */}

        <div
          className="
          bg-slate-900
          rounded-3xl
          p-6
          h-[500px]
          overflow-y-auto
          border
          border-slate-800
          "
        >

          {messages.map((msg, index) => (

            <div
              key={index}
              className={`
              mb-5
              ${
                msg.role === "user"
                  ? "text-right"
                  : "text-left"
              }
              `}
            >

              <div
                className={`
                inline-block
                max-w-[75%]
                px-5
                py-4
                rounded-2xl
                ${
                  msg.role === "user"
                    ? "bg-indigo-600"
                    : "bg-slate-700"
                }
                `}
              >

                <div className="text-xs opacity-70 mb-2">

                  {msg.role === "user"
                    ? "👤 You"
                    : "🤖 AI Assistant"}

                </div>

                {msg.text}

              </div>

            </div>

          ))}

        </div>

        {/* Input Area */}

        <div className="flex gap-3 mt-6">

          <input
            type="text"
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                handleSend();
              }
            }}
            placeholder="Ask anything..."
            className="
            flex-1
            p-4
            rounded-2xl
            bg-slate-800
            outline-none
            border
            border-slate-700
            "
          />

          <button
            onClick={handleSend}
            className="
            bg-indigo-600
            px-8
            rounded-2xl
            hover:bg-indigo-700
            transition-all
            "
          >
            Send
          </button>

        </div>

      </div>

    </div>
  );
}
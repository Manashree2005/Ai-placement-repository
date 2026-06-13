import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Loading() {

const navigate = useNavigate();

const [progress, setProgress] = useState(0);
const [step, setStep] = useState("Reading Job Description...");

useEffect(() => {

```
const interval = setInterval(() => {

  setProgress((prev) => {

    const next = prev + 25;

    if (next === 25)
      setStep("Extracting Skills...");

    if (next === 50)
      setStep("Comparing Candidate Profile...");

    if (next === 75)
      setStep("Generating Roadmap...");

    if (next >= 100) {

      clearInterval(interval);

      setTimeout(() => {

        navigate("/result", {
          state: {
            score: 82,
            difficulty: "Medium",
            skills: [
              "Java",
              "SQL",
              "AWS"
            ],
            missingSkills: [
              "Docker",
              "System Design"
            ]
          }
        });

      }, 500);

      return 100;
    }

    return next;
  });

}, 1000);

return () => clearInterval(interval);
```

}, []);

return ( <div
   className="
   min-h-screen
   bg-slate-950
   text-white
   flex
   flex-col
   justify-center
   items-center
   px-10
   "
 >

```
  <h1 className="text-5xl font-bold mb-4">
    🤖 AI Analysis Engine
  </h1>

  <p className="text-gray-400 mb-10">
    Analyzing uploaded Job Description
  </p>

  <div
    className="
    w-full
    max-w-2xl
    bg-slate-800
    rounded-full
    h-6
    overflow-hidden
    "
  >

    <div
      className="
      bg-indigo-600
      h-6
      transition-all
      duration-700
      "
      style={{
        width: `${progress}%`
      }}
    />

  </div>

  <h2 className="text-3xl font-bold mt-8">
    {progress}%
  </h2>

  <p className="text-xl text-indigo-400 mt-4">
    {step}
  </p>

  <div className="mt-12 space-y-3 text-lg">

    <p>📄 Reading JD</p>

    <p>🧠 Extracting Skills</p>

    <p>📊 Gap Analysis</p>

    <p>🗺 Building Roadmap</p>

  </div>

</div>

);
}

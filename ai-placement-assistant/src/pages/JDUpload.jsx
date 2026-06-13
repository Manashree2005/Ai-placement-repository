import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaCloudUploadAlt } from "react-icons/fa";

export default function JDUpload() {

const [file, setFile] = useState(null);

const navigate = useNavigate();

const handleAnalyze = () => {

```
if (!file) {
  alert("Please upload a Job Description");
  return;
}

navigate("/loading");
```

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

    <h1 className="text-5xl font-bold mb-4">
      JD Analyzer
    </h1>

    <p className="text-gray-400 mb-10">
      Upload a Job Description and let AI
      analyze skills, requirements, and
      interview readiness.
    </p>

    <div
      className="
      border-2
      border-dashed
      border-indigo-500
      rounded-3xl
      h-96
      bg-slate-900
      flex
      flex-col
      justify-center
      items-center
      hover:border-purple-400
      transition-all
      "
    >

      <FaCloudUploadAlt
        className="
        text-7xl
        text-indigo-400
        mb-6
        "
      />

      <h2 className="text-2xl font-bold">
        Drag & Drop JD Here
      </h2>

      <p className="text-gray-400 mt-2 mb-6">
        PDF, DOC, DOCX or TXT
      </p>

      <input
        type="file"
        accept=".pdf,.doc,.docx,.txt"
        onChange={(e) =>
          setFile(e.target.files[0])
        }
        className="
        bg-slate-800
        p-3
        rounded-xl
        "
      />

      {file && (
        <div
          className="
          mt-6
          bg-slate-800
          px-6
          py-3
          rounded-xl
          "
        >
          📄 {file.name}
        </div>
      )}

    </div>

    <button
      onClick={handleAnalyze}
      className="
      mt-8
      bg-indigo-600
      px-10
      py-4
      rounded-xl
      text-lg
      font-semibold
      hover:bg-indigo-700
      transition-all
      "
    >
      🤖 Analyze with AI
    </button>

  </div>

</div>

);
}

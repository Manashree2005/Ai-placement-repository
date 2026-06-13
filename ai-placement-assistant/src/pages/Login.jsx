import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

export default function Login() {
    const navigate = useNavigate();

    const handleLogin = () => {

  localStorage.setItem(
    "user",
    "loggedin"
  );

  navigate("/dashboard");
};
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
      <div className="bg-slate-900 p-8 rounded-xl w-96">

        <h1 className="text-3xl font-bold mb-6 text-center">
          AI Placement Assistant
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-4 rounded bg-slate-800"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-4 rounded bg-slate-800"
        />

        <button
  onClick={handleLogin}
  className="
  bg-indigo-600
  px-6
  py-3
  rounded-xl
  "
>
  Login
</button>

        <p className="mt-4 text-center">
          Don't have an account?{" "}
          <Link
            to="/signup"
            className="text-indigo-400"
          >
            Sign Up
          </Link>
        </p>

      </div>
    </div>
  );
}
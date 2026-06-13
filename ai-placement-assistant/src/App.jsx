import { BrowserRouter, Routes, Route } from "react-router-dom";

import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import Dashboard from "./pages/Dashboard";
import JDUpload from "./pages/JDUpload";
import Assessment from "./pages/Assessment";
import Analytics from "./pages/Analytics";
import Roadmap from "./pages/Roadmap";
import Chatbot from "./pages/Chatbot";
import Settings from "./pages/Settings";

import Loading from "./pages/Loading";
import Result from "./pages/Result";


function App() {
  return (
    <BrowserRouter>

      <Routes>

        {/* Public Routes */}

        <Route
          path="/"
          element={<Landing />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/signup"
          element={<Signup />}
        />

        {/* Protected Routes */}

        <Route
  path="/dashboard"
  element={<Dashboard />}
/>

        <Route
          path="/upload"
          element={
           
              <JDUpload />
            
          }
        />

        <Route
          path="/assessment"
          element={
           
              <Assessment />
           
          }
        />

        <Route
          path="/analytics"
          element={
          
              <Analytics />
           
          }
        />

        <Route
          path="/roadmap"
          element={
           
              <Roadmap />
            
          }
        />

        <Route
          path="/chat"
          element={
            
              <Chatbot />
           
          }
        />

        <Route
          path="/settings"
          element={
          
              <Settings />
            
          }
        />

        <Route
          path="/loading"
          element={
           
              <Loading />
            
          }
        />

        <Route
          path="/result"
          element={
            
              <Result />
            
          }
        />

      </Routes>

    </BrowserRouter>
  );
}

export default App;
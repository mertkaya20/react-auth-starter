import React from "react";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { auth } from "../lib/firebase";

const Landing = () => {
  const navigate = useNavigate();

  const handleSignOut = async () => {
    await signOut(auth);
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-serif text-slate-800">Welcome! 👋</h1>
      <p className="text-sm text-slate-400 font-light">
        You are successfully signed in.
      </p>
      <button
        onClick={handleSignOut}
        className="mt-2 px-6 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors"
      >
        Sign Out
      </button>
    </div>
  );
};

export default Landing;

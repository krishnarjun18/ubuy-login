import React from "react";

export default function Tabs({ active, onChange }) {
  return (
    <div className="mt-4 mx-8 flex rounded-md overflow-hidden">
      <button
        onClick={() => onChange("login")}
        className={`flex-1 py-3 font-semibold text-sm sm:text-base transition ${
          active === "login"
            ? "bg-yellow-400 text-gray-800"
            : "bg-gray-100  text-gray-500 "
        }`}
      >
        Log In
      </button>
      <button
        onClick={() => onChange("signup")}
        className={`flex-1 py-3 font-semibold text-sm sm:text-base transition ${
          active === "signup"
            ? "bg-yellow-400 text-gray-800"
            : "bg-gray-100  text-gray-500 "
        }`}
      >
        Sign Up
      </button>
    </div>
  );
}

import React, { useState } from "react";
import { FaGoogle, FaFacebook, FaApple, FaPaypal } from "react-icons/fa";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import google from "../images/google.webp";
import facebook from "../images/facebook.webp";
import apple from "../images/apple.png";
import paypal from "../images/paypal.png";

export default function LoginForm() {
  const [authMode, setAuthMode] = useState("password");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPwd, setShowPwd] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Enter email");
    if (authMode === "otp" ? !otp : !password)
      return alert("Complete required fields");
    alert("Logged in (demo)");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Email field */}
      <div className="relative w-full group">
        {/* Floating label */}
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-200 font-bold pointer-events-none
      ${
        // Centered & large when input is empty and not hovered/focused
        email === ""
          ? "top-1/2 -translate-y-1/2 text-md text-gray-400 group-hover:top-2 group-hover:-translate-y-0 group-hover:text-xs group-hover:text-gray-400"
          : "top-2 -translate-y-0 text-xs text-gray-400"
      }`}
        >
          Email Address *
        </label>

        {/* Input field */}
        <input
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          placeholder=" "
          className="peer w-full rounded-md border border-gray-300 bg-white px-4 pt-5 pb-3 text-sm focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      <div className="flex items-center space-x-2">
        {/* Tabs */}
        <div className="flex rounded-md overflow-hidden border border-gray-300">
          <button
            type="button"
            onClick={() => setAuthMode("password")}
            className={`py-2 px-3 font-medium text-sm ${
              authMode === "password"
                ? "bg-yellow-400 text-gray-800"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            Password
          </button>
          <button
            type="button"
            onClick={() => setAuthMode("otp")}
            className={`py-2 px-3 font-medium text-sm ${
              authMode === "otp"
                ? "bg-yellow-400 text-gray-800"
                : "bg-gray-100 text-gray-400"
            }`}
          >
            OTP
          </button>
        </div>

        {/* Input + Action */}
        <div className="flex items-center flex-1 space-x-2">
          {authMode === "password" ? (
            <div className="relative flex-1 group">
              {/* Floating label */}
              <label
                htmlFor="password"
                className={`absolute left-3 transition-all duration-200 font-bold pointer-events-none
          ${
            password === ""
              ? "top-1/2 -translate-y-1/2 text-md text-gray-400 group-hover:top-2 group-hover:-translate-y-0 group-hover:text-xs group-hover:text-gray-400"
              : "top-2 -translate-y-0 text-xs text-gray-400"
          }`}
              >
                Password *
              </label>

              {/* Input field */}
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPwd ? "text" : "password"}
                placeholder=" "
                className="peer w-full rounded-md border border-gray-300 bg-white px-4 pt-5 pb-3 pr-12 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />

              {/* Toggle password visibility */}
              <button
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                aria-label={showPwd ? "Hide password" : "Show password"}
              >
                {showPwd ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
          ) : (
            <div className="relative flex-1 group">
              {/* Floating label for OTP */}
              <label
                htmlFor="otp"
                className={`absolute left-3 transition-all duration-200 font-bold pointer-events-none
          ${
            otp === ""
              ? "top-1/2 -translate-y-1/2 text-md text-gray-400 group-hover:top-2 group-hover:-translate-y-0 group-hover:text-xs group-hover:text-gray-400"
              : "top-2 -translate-y-0 text-xs text-gray-400"
          }`}
              >
                OTP *
              </label>

              {/* OTP Input */}
              <input
                id="otp"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                inputMode="numeric"
                placeholder=" "
                className="peer w-full rounded-md border border-gray-300 bg-white px-4 pt-5 pb-3 pr-12 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
            </div>
          )}
        </div>
      </div>
      {/* Forgot password (only for password mode) */}
      {authMode === "password" && (
        <div className="text-right ">
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            className="text-sm text-gray-400 font-bold underline hover:text-gray-500"
          >
            Forgot Your Password?
          </a>
        </div>
      )}

      {/* Get OTP link (only for OTP mode) */}
      {authMode === "otp" && (
        <div className="text-right">
          <button
            type="button"
            onClick={() => alert("OTP sent (demo)")}
            className="text-sm text-gray-400 font-bold underline hover:text-gray-500"
          >
            Get OTP?
          </button>
        </div>
      )}
      {/* Login Button */}
      <button className="w-full py-3 rounded-lg bg-yellow-400 text-black font-bold">
        Login
      </button>

      {/* Social Buttons */}
      <div className="border border-gray-300 rounded-lg p-1 flex justify-center">
        <div className="flex items-center gap-3">
          <div className="flex items-center ">
            <img
              src={google}
              alt="Google"
              className="w-9 h-9 object-contain cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
            />
            <img
              src={facebook}
              alt="Facebook"
              className="w-9 h-9 object-contain cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
            />
            <img
              src={apple}
              alt="Apple"
              className="w-9 h-9 object-contain cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
            />
            <img
              src={paypal}
              alt="PayPal"
              className="w-9 h-9 object-contain cursor-pointer hover:bg-gray-50 p-2 rounded-lg"
            />
          </div>
          <span className="text-black font-semibold text-md">
            Login with Social Accounts
          </span>
        </div>
      </div>
    </form>
  );
}

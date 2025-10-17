import React, { useState } from "react";
import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaFacebook,
  FaApple,
  FaPaypal,
} from "react-icons/fa";
import recaptcha from "../images/captcha.webp";
import google from "../images/google.webp";
import facebook from "../images/facebook.webp";
import apple from "../images/apple.png";
import paypal from "../images/paypal.png";
export default function SignupForm() {
  const [authMode, setAuthMode] = useState("otp");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [mailing, setMailing] = useState(false);
  const [captcha, setCaptcha] = useState(false);
  const [showPwd, setShowPwd] = useState(false);

  const onSubmit = (e) => {
    e.preventDefault();
    if (!email) return alert("Enter email");
    if (authMode === "otp" ? !otp : !password)
      return alert("Complete required fields");
    if (!captcha) return alert("Please verify reCAPTCHA");
    alert("Registered (demo)");
  };

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      {/* Email Field */}
      <div className="relative w-full group">
        <label
          htmlFor="email"
          className={`absolute left-4 transition-all duration-200 font-bold pointer-events-none
            ${
              email === ""
                ? "top-1/2 -translate-y-1/2 text-md text-gray-400 group-hover:top-2 group-hover:-translate-y-0 group-hover:text-xs group-hover:text-gray-400"
                : "top-2 -translate-y-0 text-xs text-gray-400"
            }`}
        >
          Email Address *
        </label>
        <input
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          type="email"
          required
          placeholder=" "
          className="peer w-full rounded-lg border border-gray-300 bg-white px-4 pt-5 pb-3 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
      </div>

      {/* OTP / Password Tabs */}
      <div className="flex items-center space-x-2 w-full">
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
        <div className="relative flex-1">
          {authMode === "password" ? (
            <div className="relative w-full group">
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
              <input
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                type={showPwd ? "text" : "password"}
                placeholder=" "
                className="peer w-full rounded-lg border border-gray-300 bg-white px-4 pt-5 pb-3 pr-12 focus:outline-none focus:ring-2 focus:ring-yellow-400"
              />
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
            <div className="relative w-full group">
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
              <input
                id="otp"
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                inputMode="numeric"
                placeholder=" "
                className="peer w-full rounded-lg border border-gray-300 bg-white px-4 pt-5 pb-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 tracking-widest text-left"
              />
            </div>
          )}
        </div>
      </div>

      {/* Get OTP link */}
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

      {/* Mailing & Captcha */}
      <div className="space-y-2">
        <label className="flex items-start gap-2 text-sm">
          <input
            type="checkbox"
            checked={mailing}
            onChange={(e) => setMailing(e.target.checked)}
            className="mt-1 w-5 h-5"
          />
          <span className="text-gray-500 text-sm font-medium">
            Join Our Mailing List- Get updates on Rollbacks, special pricing,
            hot new items, gift ideas and more.
          </span>
        </label>

        <label className="flex items-center justify-between border border-gray-300 p-3 w-[60%] bg-gray-100">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={captcha}
              onChange={(e) => setCaptcha(e.target.checked)}
              className="w-6 h-6"
            />
            <span className="text-md font-medium">I'm not a robot</span>
          </div>
          <img
            src={recaptcha}
            alt="mock reCAPTCHA"
            className="h-12 w-auto object-contain"
          />
        </label>
      </div>

      {/* Submit */}
      <button className="w-full py-3 rounded-lg bg-yellow-400 text-black font-bold">
        Register
      </button>

      {/* Terms and Conditions */}
      <p className="text-left text-sm text-gray-500 mt-2">
        By continuing you agree to Ubuy&apos;s{" "}
        <a
          href="#"
          className="text-gray-600 underline hover:text-yellow-700 font-medium"
        >
          Terms and Conditions
        </a>
      </p>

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

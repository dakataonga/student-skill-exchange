
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { Mail, Lock, LoaderCircle, Eye, EyeOff } from "lucide-react";
import { api } from "../api.js";
import { useAuth } from "../AuthContext.jsx";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const cleanEmail = email.trim().toLowerCase();

      if (!cleanEmail || !password) {
        setError("Please enter your email and password.");
        return;
      }

      const data = await api.post("/auth/login", {
        email: cleanEmail,
        password: password,
      });

      if (!data || !data.token || !data.user) {
        throw new Error("Invalid server response. Please try again.");
      }

      login(data.token, data.user);

      navigate("/browse");

    } catch (err) {
      console.error("Login error:", err);

      setError(
        err.message || "Unable to login. Please check your details."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-sm mx-auto mt-16 p-6 border rounded-lg shadow-sm">

      <h1 className="text-xl font-bold mb-2">
        Welcome Back
      </h1>

      <p className="text-sm text-gray-500 mb-5">
        Log in to your Student Skill Exchange account.
      </p>

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded text-sm mb-4">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        {/* Email */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Email Address
          </label>

          <div className="relative">
            <Mail
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              className="border p-2 pl-10 rounded w-full outline-none focus:ring-2 focus:ring-moss-500"
              placeholder="Enter your email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="username"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              inputMode="email"
              required
            />
          </div>
        </div>

        {/* Password */}
        <div>
          <label className="block text-sm font-medium mb-1">
            Password
          </label>

          <div className="relative">
            <Lock
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
            />

            <input
              className="border p-2 pl-10 pr-12 rounded w-full outline-none focus:ring-2 focus:ring-moss-500"
              placeholder="Enter your password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              required
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff size={18} />
              ) : (
                <Eye size={18} />
              )}
            </button>
          </div>
        </div>

        {/* Login button */}
        <button
          type="submit"
          disabled={loading}
          className="bg-moss-600 hover:bg-moss-700 text-white py-2.5 rounded flex items-center justify-center gap-2 disabled:opacity-60"
        >
          {loading && (
            <LoaderCircle size={18} className="animate-spin" />
          )}

          {loading ? "Logging in..." : "Log in"}
        </button>

      </form>

      {/* Forgot password */}
      <div className="text-right mt-3">
        <Link
          to="/forgot-password"
          className="text-sm text-moss-600 hover:underline"
        >
          Forgot password?
        </Link>
      </div>

      {/* Register */}
      <p className="text-sm mt-5 text-center">
        Don't have an account?{" "}
        <Link
          to="/register"
          className="text-indigo-600 font-medium hover:underline"
        >
          Sign up
        </Link>
      </p>

    </div>
  );
}

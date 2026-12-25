"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, UserPlus } from "lucide-react";
import { validateProfileName } from "@/lib/security/name-policy";

export function RegisterForm() {
  const router = useRouter();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [nameWarnings, setNameWarnings] = useState({
    fullName: "",
    username: "",
  });

  const hasNameWarning = Boolean(nameWarnings.fullName || nameWarnings.username);

  function handleNameChange(event: React.ChangeEvent<HTMLInputElement>) {
    const { name, value } = event.target;

    if (name !== "fullName" && name !== "username") return;

    const result = validateProfileName(
      value,
      name === "fullName" ? "Full name" : "Username"
    );

    setNameWarnings((current) => ({
      ...current,
      [name]: result.allowed ? "" : result.reason || "",
    }));
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const formData = new FormData(event.currentTarget);

    const fullNameResult = validateProfileName(
      String(formData.get("fullName") || ""),
      "Full name"
    );

    const usernameResult = validateProfileName(
      String(formData.get("username") || ""),
      "Username"
    );

    if (!fullNameResult.allowed || !usernameResult.allowed) {
      setNameWarnings({
        fullName: fullNameResult.allowed ? "" : fullNameResult.reason || "",
        username: usernameResult.allowed ? "" : usernameResult.reason || "",
      });
      setMessage(fullNameResult.reason || usernameResult.reason || "Please fix the highlighted fields.");
      setLoading(false);
      return;
    }

    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setMessage(data.error || "Registration failed.");
        return;
      }

      router.push(data.profile?.role === "ADMIN" ? "/admin" : "/dashboard");
      router.refresh();
    } catch {
      setMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto grid max-w-2xl gap-4 rounded-xl border border-neutral-200 bg-white p-6 shadow-none"
    >
      <div>
        <h1 className="text-3xl font-semibold text-neutral-950">Create account</h1>
        <p className="mt-2 text-sm text-neutral-500">
          Create a student account to upload, request, and access approved academic resources.
        </p>
      </div>

      {message && (
        <div className="rounded-xl bg-red-50 p-4 text-sm font-bold text-red-700">
          {message}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Full name
          </label>
          <input
            name="fullName"
            required
            className="input"
            placeholder="Rahul Sharma"
            onChange={handleNameChange}
          />
          {nameWarnings.fullName && (
            <p className="mt-2 text-xs font-bold text-red-600">
              {nameWarnings.fullName}
            </p>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Username
          </label>
          <input
            name="username"
            required
            className="input"
            placeholder="rahul_cse"
            onChange={handleNameChange}
          />
          {nameWarnings.username && (
            <p className="mt-2 text-xs font-bold text-red-600">
              {nameWarnings.username}
            </p>
          )}
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Email
          </label>
          <input
            name="email"
            required
            type="email"
            className="input"
            placeholder="you@example.com"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Password
          </label>
          <input
            name="password"
            required
            type="password"
            minLength={8}
            className="input"
            placeholder="Minimum 8 characters"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Confirm Password
          </label>
          <input
            name="confirmPassword"
            required
            type="password"
            minLength={8}
            className="input"
            placeholder="Re-enter password"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Branch
          </label>
          <select name="branch" className="input">
            <option>CSE</option>
            <option>IT</option>
            <option>ECE</option>
            <option>ME</option>
            <option>CE</option>
          </select>
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Semester
          </label>
          <select name="semester" className="input">
            <option>1st</option>
            <option>2nd</option>
            <option>3rd</option>
            <option>4th</option>
            <option>5th</option>
            <option>6th</option>
            <option>7th</option>
            <option>8th</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-neutral-700">
            Enrollment number
          </label>
          <input name="enrollmentNo" className="input" placeholder="Optional" />
        </div>
      </div>

      <button
        disabled={loading || hasNameWarning}
        className="inline-flex items-center justify-center gap-2 rounded-xl bg-neutral-900 px-5 py-4 text-sm font-semibold text-white hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <UserPlus className="h-5 w-5" />}
        Register
      </button>

      <p className="text-center text-sm text-neutral-500">
        Already have an account?{" "}
        <Link href="/login" className="font-semibold text-neutral-700">
          Login
        </Link>
      </p>
    </form>
  );
}
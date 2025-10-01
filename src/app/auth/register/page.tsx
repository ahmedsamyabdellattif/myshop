"use client";
import React, { useState } from "react";
import Link from "next/link";
import "./auth.css";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const [msg, setMsg] = useState("");

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setMsg("Account created successfully (mock)");
  }

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-2 text-center">Create Account</h1>
      <form
        className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4"
        onSubmit={submit}
      >
        <input
          type="text"
          placeholder="Full Name"
          className="w-full border rounded-md p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="email"
          placeholder="Email Address"
          className="w-full border rounded-md p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full border rounded-md p-2"
          value={pass}
          onChange={(e) => setPass(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-emerald-700 text-white p-2 rounded-md hover:bg-emerald-800"
        >
          Sign Up
        </button>
        {msg && <p className="text-green-600 text-center">{msg}</p>}
        <p className="text-center mt-2">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-blue-500 hover:underline">
            Login here
          </Link>
        </p>
      </form>
    </div>
  );
}

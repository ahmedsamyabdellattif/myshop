"use client";
import "./auth.css";

import Link from "next/link";


export default function ForgotPasswordPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Forgot Password</h1>
      <form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
        <input type="text" placeholder="Enter your email" className="w-full border rounded-md p-2"/>
        <button type="submit" className="w-full bg-emerald-700 text-white p-2 rounded-md hover:bg-emerald-800">
          Reset Password
        </button>
        <p className="text-center mt-2">
          <Link href="/auth/login" className="text-blue-500 hover:underline">
            Back to Login
          </Link>
        </p>
      </form>
    </div>
  );
}

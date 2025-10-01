<<<<<<< HEAD
'use client'
import React, { useState } from 'react'


export default function Register(){
const [email,setEmail]=useState('')
const [pass,setPass]=useState('')
const [msg,setMsg]=useState('')
function submit(e: React.FormEvent){ e.preventDefault(); setMsg('تم التسجيل (mock)') }
return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl font-semibold mb-4">تسجيل</h2>
<form onSubmit={submit} className="space-y-3">
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="الإيميل" className="w-full p-2 border rounded" />
<input value={pass} onChange={e=>setPass(e.target.value)} placeholder="كلمة السر" type="password" className="w-full p-2 border rounded" />
<button className="px-4 py-2 bg-primary text-white rounded">تسجيل</button>
{msg && <p className="text-green-600">{msg}</p>}
</form>
</div>
)
}
=======
"use client";
import "./auth.css";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Register</h1>
      <form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
        <input type="text" placeholder="Full Name" className="w-full border rounded-md p-2"/>
        <input type="text" placeholder="Email" className="w-full border rounded-md p-2"/>
        <input type="password" placeholder="Password" className="w-full border rounded-md p-2"/>
        <button type="submit" className="w-full bg-emerald-700 text-white p-2 rounded-md hover:bg-emerald-800">
          Register
        </button>
        <p className="text-center mt-2">
          Already have an account?{" "}
          <Link href="/auth/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}
>>>>>>> a9c00fe (first commit)

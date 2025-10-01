<<<<<<< HEAD
'use client'
import React, { useState } from 'react'
import Link from 'next/link'


export default function Login(){
const [email, setEmail] = useState('')
const [pass, setPass] = useState('')
const [msg, setMsg] = useState('')


function submit(e: React.FormEvent){
e.preventDefault();
setMsg('تم تسجيل الدخول (mock)')
}


return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl font-semibold mb-4">دخول</h2>
<form onSubmit={submit} className="space-y-3">
<input value={email} onChange={e=>setEmail(e.target.value)} placeholder="الإيميل" className="w-full p-2 border rounded" />
<input value={pass} onChange={e=>setPass(e.target.value)} placeholder="كلمة السر" type="password" className="w-full p-2 border rounded" />
<div className="flex justify-between items-center">
<button className="px-4 py-2 bg-primary text-white rounded">دخول</button>
<Link href="/auth/forgot-password">نسيت كلمة السر؟</Link>
</div>
{msg && <p className="text-green-600">{msg}</p>}
</form>
</div>
)
}
=======
"use client";
import Link from "next/link";
import "./auth.css";


export default function LoginPage() {
  return (
    <div className="container mx-auto py-8">
      <h1 className="text-2xl font-bold mb-6">Login</h1>
      <form className="max-w-md mx-auto bg-white p-6 rounded-lg shadow-md space-y-4">
        <input type="text" placeholder="Email" className="w-full border rounded-md p-2"/>
        <input type="password" placeholder="Password" className="w-full border rounded-md p-2"/>
        <button type="submit" className="w-full bg-emerald-700 text-white p-2 rounded-md hover:bg-emerald-800">
          Sign In
        </button>
      <p className="text-center mt-2">
  <Link href="/auth/forgot-password" className="text-blue-500 hover:underline">
    Forgot Password?
  </Link>
</p>

        <p className="text-center mt-2">
          Don't have an account?{" "}
          <Link href="/auth/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}
>>>>>>> a9c00fe (first commit)

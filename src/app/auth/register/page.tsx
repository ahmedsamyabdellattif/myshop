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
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
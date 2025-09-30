'use client'
import React, { useState } from 'react'


export default function Forgot(){
const [email,setEmail]=useState('')
const [sent,setSent]=useState(false)
function submit(e: React.FormEvent){ e.preventDefault(); setSent(true) }
return (
<div className="max-w-md mx-auto">
<h2 className="text-2xl font-semibold mb-4">استعادة كلمة المرور</h2>
{!sent ? (
<form onSubmit={submit} className="space-y-3">
<input value={email} onChange={e
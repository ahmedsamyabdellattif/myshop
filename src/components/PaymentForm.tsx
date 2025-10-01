"use client";
import { useState } from "react";

export default function PaymentForm() {
  const [form, setForm] = useState({ cardNumber: "", expiry: "", cvc: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Payment submitted!");
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white shadow rounded-lg p-6 space-y-4">
      <input name="cardNumber" value={form.cardNumber} onChange={handleChange} placeholder="Card Number" className="w-full border rounded-md px-3 py-2" required />
      <div className="flex gap-4">
        <input name="expiry" value={form.expiry} onChange={handleChange} placeholder="MM/YY" className="flex-1 border rounded-md px-3 py-2" required />
        <input name="cvc" value={form.cvc} onChange={handleChange} placeholder="CVC" className="flex-1 border rounded-md px-3 py-2" required />
      </div>
      <button className="w-full bg-emerald-700 text-white py-2 rounded-md hover:bg-emerald-800">Pay Now</button>
    </form>
  );
}

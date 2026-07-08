'use client'
import Link from "next/link";
import { useState } from "react";

export default function RegisterPage() {
  const [user,setUser] = useState({
    name:'',
    email:'',
    password : ''
  });
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <p className="text-sm uppercase tracking-[0.2em] text-black/60">Create account</p>
        <h1 className="text-2xl font-semibold">Register</h1>
        <p className="text-sm text-black/70">Fill in the form to get started.</p>
      </div>

      <form className="space-y-4">
        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="name">
            Full name
          </label>
          <input
            id="name"
            type="text"
            placeholder="Your name"
            className="w-full border border-black/20 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            className="w-full border border-black/20 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-medium" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            className="w-full border border-black/20 px-3 py-2 text-sm outline-none focus:border-black"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-sm bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-black/90"
        >
          Register
        </button>
      </form>

      <p className="text-sm text-black/70">
        Already have an account?{" "}
        <Link href="/login" className="font-medium underline">
          Login
        </Link>
      </p>
    </div>
  );
}

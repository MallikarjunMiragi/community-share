import Link from "next/link";
import { Suspense } from "react";
import { login, signup } from "./actions";

// This component handles the URL parameters
async function AuthForm({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  const params = await searchParams;
  
  return (
    <form className="flex flex-col gap-4">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">
          Email
        </label>
        <input
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all"
          name="email"
          placeholder="you@apartment.com"
          required
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">
          Password
        </label>
        <input
          className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />
      </div>

      <div className="mt-4 flex flex-col gap-3">
        <button
          formAction={login}
          className="w-full rounded-xl bg-teal-600 px-4 py-3 font-semibold text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 transition-all active:scale-95"
        >
          Sign In
        </button>
        <button
          formAction={signup}
          className="w-full rounded-xl bg-white px-4 py-3 font-semibold text-slate-800 border border-slate-200 hover:bg-slate-50 transition-all active:scale-95"
        >
          Create Account
        </button>
      </div>

      {params?.message && (
        <p className="mt-4 text-center text-sm text-coral-500 font-medium">
          {params.message}
        </p>
      )}
    </form>
  );
}

// This is the main page
export default function LoginPage({ searchParams }: { searchParams: Promise<{ message?: string }> }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-stone-50 p-4">
      <Link
        href="/"
        className="absolute left-8 top-8 text-sm font-semibold text-slate-600 hover:text-teal-600 transition-colors"
      >
        ← Back to Home
      </Link>

      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-sm border border-slate-100">
        <h2 className="text-2xl font-bold text-slate-800 text-center mb-8">
          Welcome to your Community
        </h2>

        <Suspense fallback={<p className="text-center text-slate-500">Loading form...</p>}>
          <AuthForm searchParams={searchParams} />
        </Suspense>
        
      </div>
    </div>
  );
}

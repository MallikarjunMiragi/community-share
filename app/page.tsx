import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-stone-50 p-6">
      <div className="max-w-2xl text-center">
        <h1 className="text-4xl font-bold text-slate-800 sm:text-6xl">
          Share More. <span className="text-teal-600">Buy Less.</span>
        </h1>
        <p className="mt-6 text-lg leading-8 text-slate-600">
          The trusted way to borrow tools, books, and appliances from your neighbors. 
          Built exclusively for verified apartment communities.
        </p>
        <div className="mt-10 flex items-center justify-center gap-x-6">
          <Link
            href="/login"
            className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-teal-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-600 transition-all active:scale-95"
          >
            Join Your Community
          </Link>
          <Link href="/about" className="text-sm font-semibold leading-6 text-slate-800 hover:text-coral-500 transition-colors">
            How it works <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </main>
  );
}

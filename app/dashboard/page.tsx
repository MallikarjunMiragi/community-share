import { Suspense } from "react";
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

// This inner component handles all the data fetching
async function DashboardContent() {
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    redirect("/login");
  }

  const { data: items } = await supabase
    .from("items")
    .select("*")
    .order("created_at", { ascending: false });

  const signOut = async () => {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="font-bold text-xl text-slate-800">
            Community<span className="text-teal-600">Share</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500 hidden sm:block">
              {user.email}
            </span>
            <form action={signOut}>
              <button className="text-sm font-medium text-slate-600 hover:text-orange-500 transition-colors">
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Available Items</h1>
          <Link
            href="/dashboard/items/new"
            className="rounded-xl bg-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-teal-500 transition-all active:scale-95"
          >
            + List an Item
          </Link>
        </div>

        {items && items.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {items.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden flex flex-col">
                <div className="h-48 bg-slate-100 w-full flex items-center justify-center">
                  <span className="text-slate-400 text-sm">No Image</span>
                </div>
                <div className="p-4 flex flex-col flex-grow">
                  <span className="text-xs font-semibold text-teal-600 mb-1 uppercase tracking-wider">
                    {item.category || "General"}
                  </span>
                  <h3 className="font-bold text-slate-800 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 line-clamp-2 mb-4">
                    {item.description || "No description provided."}
                  </p>
                  <div className="mt-auto">
                    <button className="w-full rounded-lg bg-stone-100 px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-stone-200 transition-colors">
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-100 shadow-sm">
            <h3 className="text-lg font-medium text-slate-800 mb-2">No items listed yet</h3>
            <p className="text-slate-500 mb-6">Be the first to share something with your community!</p>
            <Link
              href="/dashboard/items/new"
              className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-orange-400 transition-all active:scale-95"
            >
              List your first item
            </Link>
          </div>
        )}
      </main>
    </div>
  );
}

// This is the outer page shell — it wraps everything in Suspense
export default function DashboardPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <p className="text-slate-500 text-sm">Loading your community...</p>
      </div>
    }>
      <DashboardContent />
    </Suspense>
  );
}

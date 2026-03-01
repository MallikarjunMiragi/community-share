"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

const CATEGORIES = [
  "🔧 Tools",
  "📚 Books",
  "🏠 Home Appliances",
  "🎮 Electronics",
  "🧹 Cleaning",
  "🎉 Party & Events",
  "🚲 Sports & Outdoors",
  "👗 Clothing",
  "🍳 Kitchen",
  "📦 Other",
];

export default function NewItemPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "",
    max_borrow_days: 7,
    condition: "Good",
  });

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      router.push("/login");
      return;
    }

    let image_url = null;

    // Upload image if one was selected
    if (imageFile) {
      const fileExt = imageFile.name.split(".").pop();
      const fileName = `${user.id}-${Date.now()}.${fileExt}`;

      const { data: uploadData, error: uploadError } = await supabase.storage
        .from("item-images")
        .upload(fileName, imageFile);

      if (!uploadError && uploadData) {
        const { data: publicUrl } = supabase.storage
          .from("item-images")
          .getPublicUrl(fileName);
        image_url = publicUrl.publicUrl;
      }
    }

    // Insert item into database
    const { error } = await supabase.from("items").insert({
      owner_id: user.id,
      title: formData.title,
      description: formData.description,
      category: formData.category,
      max_borrow_days: formData.max_borrow_days,
      image_url,
      is_available: true,
    });

    setLoading(false);

    if (!error) {
      router.push("/dashboard");
    } else {
      alert("Error listing item: " + error.message);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/dashboard" className="font-bold text-xl text-slate-800">
            Community<span className="text-teal-600">Share</span>
          </Link>
          <Link href="/dashboard" className="text-sm font-medium text-slate-600 hover:text-teal-600 transition-colors">
            ← Back to Dashboard
          </Link>
        </div>
      </nav>

      <main className="max-w-2xl mx-auto px-4 py-10">
        <h1 className="text-2xl font-bold text-slate-800 mb-2">List an Item</h1>
        <p className="text-slate-500 mb-8">Share something with your community. Fill in the details below.</p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          
          {/* Image Upload */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Item Photo</label>
            <label
              htmlFor="image-upload"
              className="flex flex-col items-center justify-center w-full h-52 rounded-2xl border-2 border-dashed border-slate-200 cursor-pointer hover:border-teal-400 transition-colors bg-white overflow-hidden"
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
              ) : (
                <div className="flex flex-col items-center gap-2 text-slate-400">
                  <span className="text-4xl">📷</span>
                  <span className="text-sm font-medium">Click to upload a photo</span>
                  <span className="text-xs">PNG, JPG up to 5MB</span>
                </div>
              )}
            </label>
            <input
              id="image-upload"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageChange}
            />
          </div>

          {/* Title */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Item Name *</label>
            <input
              required
              type="text"
              placeholder="e.g. Bosch Power Drill, Harry Potter Book Set..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-white"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
            <textarea
              rows={3}
              placeholder="Describe the item, any rules, accessories included, how to use it..."
              className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-white resize-none"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            />
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Category *</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat })}
                  className={`rounded-xl px-3 py-2 text-sm font-medium border transition-all text-left ${
                    formData.category === cat
                      ? "bg-teal-600 text-white border-teal-600"
                      : "bg-white text-slate-600 border-slate-200 hover:border-teal-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Condition + Max Borrow Days (side by side) */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Condition</label>
              <select
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-white"
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
              >
                <option>Like New</option>
                <option>Good</option>
                <option>Fair</option>
                <option>Needs Care</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Max Borrow Days</label>
              <input
                type="number"
                min={1}
                max={30}
                className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-teal-600 focus:outline-none focus:ring-1 focus:ring-teal-600 transition-all bg-white"
                value={formData.max_borrow_days}
                onChange={(e) => setFormData({ ...formData, max_borrow_days: Number(e.target.value) })}
              />
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading || !formData.title || !formData.category}
            className="w-full rounded-xl bg-teal-600 px-4 py-4 font-bold text-white shadow-sm hover:bg-teal-500 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed text-base"
          >
            {loading ? "Listing your item..." : "✅ List this Item"}
          </button>
        </form>
      </main>
    </div>
  );
}

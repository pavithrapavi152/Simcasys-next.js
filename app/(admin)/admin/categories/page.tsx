"use client";

import { FormEvent, useEffect, useState } from "react";
import { Trash2 } from "lucide-react";

interface Category {
  CategoryId: string;
  CategoryTitle: string;
  Slug: string;
  IsActive: boolean;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState<string | null>(null);

  const loadCategories = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/categories");
      const data = await res.json();
      if (data.success) setCategories(data.categories);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleCreate = async (e: FormEvent) => {
    e.preventDefault();
    setMessage(null);
    const res = await fetch("/api/categories", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, slug }),
    });
    const data = await res.json();
    if (res.ok && data.success) {
      setTitle("");
      setSlug("");
      setMessage("Category created.");
      await loadCategories();
    } else {
      setMessage(data.message || "Failed to create category.");
    }
  };

  const toggleActive = async (cat: Category) => {
    await fetch(`/api/categories/${cat.CategoryId}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !cat.IsActive }),
    });
    await loadCategories();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this category?")) return;
    const res = await fetch(`/api/categories/${id}`, { method: "DELETE" });
    const data = await res.json();
    if (!res.ok) setMessage(data.message || "Delete failed.");
    await loadCategories();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Category <span className="text-green-600">Management</span>
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Organize blog posts by topic.
        </p>
      </div>

      {message && (
        <div className="rounded-xl bg-green-50 px-4 py-3 text-sm font-medium text-green-700">
          {message}
        </div>
      )}

      <form
        onSubmit={handleCreate}
        className="flex flex-wrap items-end gap-4 rounded-2xl bg-white p-6 shadow-sm"
      >
        <div className="flex-1 min-w-[200px]">
          <label className="mb-1 block text-sm font-semibold text-gray-700">
            Category Title
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g., Cloud & DevOps"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600"
          />
        </div>
        <div className="flex-1 min-w-[180px]">
          <label className="mb-1 block text-sm font-semibold text-gray-700">
            Slug (optional)
          </label>
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="cloud-devops"
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600"
          />
        </div>
        <button
          type="submit"
          className="rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white hover:bg-green-700"
        >
          Add Category
        </button>
      </form>

      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-gray-900">Categories</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Loading...</p>
        ) : categories.length === 0 ? (
          <p className="text-sm text-gray-500">No categories yet.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {categories.map((cat) => (
              <div
                key={cat.CategoryId}
                className="flex items-center justify-between py-3"
              >
                <div>
                  <p className="font-semibold text-gray-900">
                    {cat.CategoryTitle}
                  </p>
                  <p className="text-xs text-gray-500">/{cat.Slug}</p>
                </div>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => toggleActive(cat)}
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      cat.IsActive
                        ? "bg-green-50 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    }`}
                  >
                    {cat.IsActive ? "Active" : "Inactive"}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(cat.CategoryId)}
                    aria-label="Delete category"
                    className="rounded-lg p-1.5 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}


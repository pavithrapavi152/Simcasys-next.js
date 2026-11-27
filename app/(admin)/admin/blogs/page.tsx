"use client";

import { FormEvent, useEffect, useState } from "react";
import { Pencil, Plus, Trash2, Upload } from "lucide-react";

interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string;
  image: string | null;
  category_id: string | null;
  category_title?: string | null;
  is_published: boolean;
}

interface Category {
  CategoryId: string;
  CategoryTitle: string;
}

export default function AdminBlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState<{ type: "ok" | "err"; text: string } | null>(null);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isPublished, setIsPublished] = useState(true);

  const loadData = async () => {
    setLoading(true);
    try {
      const [bRes, cRes] = await Promise.all([
        fetch("/api/blogs"),
        fetch("/api/categories"),
      ]);
      const bData = await bRes.json();
      const cData = await cRes.json();
      if (bData.success) setBlogs(bData.blogs);
      if (cData.success) setCategories(cData.categories);
    } catch {
      setMessage({ type: "err", text: "Failed to load blogs" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setSlug("");
    setContent("");
    setImage("");
    setCategoryId("");
    setIsPublished(true);
  };

  const handleImageUpload = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setMessage(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Upload failed");
      }
      setImage(data.url);
      setMessage({ type: "ok", text: "Image uploaded to Azure Blob Storage." });
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Image upload failed",
      });
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);

    try {
      const url = editingId ? `/api/blogs/${editingId}` : "/api/blogs";
      const method = editingId ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          slug,
          content,
          image: image || null,
          category_id: categoryId || null,
          is_published: isPublished,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.message || "Failed to save blog");
      }
      setMessage({
        type: "ok",
        text: editingId ? "Blog updated." : "Blog created.",
      });
      resetForm();
      await loadData();
    } catch (err) {
      setMessage({
        type: "err",
        text: err instanceof Error ? err.message : "Save failed",
      });
    } finally {
      setSaving(false);
    }
  };

  const handleEdit = (blog: Blog) => {
    setEditingId(blog.id);
    setTitle(blog.title);
    setSlug(blog.slug);
    setContent(blog.content);
    setImage(blog.image || "");
    setCategoryId(blog.category_id || "");
    setIsPublished(Boolean(blog.is_published));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this blog post?")) return;
    const res = await fetch(`/api/blogs/${id}`, { method: "DELETE" });
    if (res.ok) {
      setMessage({ type: "ok", text: "Blog deleted." });
      await loadData();
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">
            Blog <span className="text-green-600">Management</span>
          </h1>
          <p className="mt-1 text-sm text-gray-600">
            Create, edit, publish, and upload cover images to Azure Blob Storage.
          </p>
        </div>
        {editingId && (
          <button
            type="button"
            onClick={resetForm}
            className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
          >
            + New Blog
          </button>
        )}
      </div>

      {message && (
        <div
          className={`rounded-xl px-4 py-3 text-sm font-medium ${
            message.type === "ok"
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {message.text}
        </div>
      )}

      <form
        onSubmit={handleSubmit}
        className="space-y-5 rounded-2xl bg-white p-6 shadow-sm md:p-8"
      >
        <h2 className="flex items-center gap-2 text-xl font-bold text-gray-900">
          <Plus className="h-5 w-5 text-green-600" />
          {editingId ? "Edit Blog Post" : "Create Blog Post"}
        </h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter blog title"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Slug (optional, auto-generated from title)
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              placeholder="how-cloud-scales-business"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Category
            </label>
            <select
              value={categoryId}
              onChange={(e) => setCategoryId(e.target.value)}
              className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2.5 outline-none focus:border-green-600"
            >
              <option value="">Uncategorized</option>
              {categories.map((cat) => (
                <option key={cat.CategoryId} value={cat.CategoryId}>
                  {cat.CategoryTitle}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-gray-700">
              Cover Image (URL or Upload to Azure Blob)
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                placeholder="https://...blob.core.windows.net/images/..."
                className="flex-1 rounded-lg border border-gray-300 px-4 py-2.5 text-sm outline-none focus:border-green-600"
              />
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-gray-100 px-4 py-2.5 text-sm font-semibold text-gray-700 hover:bg-gray-200">
                <Upload className="h-4 w-4" />
                {uploading ? "Uploading..." : "Upload"}
                <input
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => handleImageUpload(e.target.files?.[0] || null)}
                />
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-semibold text-gray-700">
            Content
          </label>
          <textarea
            rows={6}
            required
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your article..."
            className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600"
          />
        </div>

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <input
              type="checkbox"
              checked={isPublished}
              onChange={(e) => setIsPublished(e.target.checked)}
              className="h-4 w-4 rounded accent-green-600"
            />
            Publish immediately
          </label>

          <button
            type="submit"
            disabled={saving}
            className="rounded-lg bg-green-600 px-6 py-2.5 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {saving ? "Saving..." : editingId ? "Update Blog" : "Publish Blog"}
          </button>
        </div>
      </form>

      {/* Blog List */}
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="mb-4 text-lg font-bold text-gray-900">All Blogs</h2>
        {loading ? (
          <p className="text-sm text-gray-500">Loading blogs...</p>
        ) : blogs.length === 0 ? (
          <p className="text-sm text-gray-500">No blogs found in database.</p>
        ) : (
          <div className="divide-y divide-gray-100">
            {blogs.map((blog) => (
              <div
                key={blog.id}
                className="flex flex-wrap items-center justify-between gap-4 py-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-gray-900">{blog.title}</h3>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        blog.is_published
                          ? "bg-green-50 text-green-700"
                          : "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {blog.is_published ? "Published" : "Draft"}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500">
                    /{blog.slug}
                    {blog.category_title ? ` • ${blog.category_title}` : ""}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEdit(blog)}
                    className="inline-flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-semibold text-gray-700 hover:bg-gray-50"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(blog.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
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


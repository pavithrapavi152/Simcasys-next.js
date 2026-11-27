import Link from "next/link";
import { getPublishedBlogs } from "@/lib/blogs";

export const dynamic = "force-dynamic";

export default async function BlogsPage() {
  const blogs = await getPublishedBlogs();

  return (
    <main className="min-h-[calc(100vh-4rem)] w-full bg-gray-100 px-6 py-12 md:px-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold">
              <span className="text-black">Simcasys </span>
              <span className="text-green-600">Blogs</span>
            </h1>
            <p className="mt-2 text-gray-600">
              Insights on emerging technologies, cloud engineering, and digital
              transformation.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {blogs.map((blog) => (
            <article
              key={blog.id}
              className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm transition hover:shadow-md"
            >
              {blog.image ? (
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-52 w-full object-cover"
                />
              ) : (
                <div className="flex h-52 w-full items-center justify-center bg-green-50 text-sm font-medium text-green-700">
                  SIMCASYS Insights
                </div>
              )}

              <div className="flex flex-1 flex-col p-6">
                {blog.category_title && (
                  <span className="mb-2 inline-block w-fit rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                    {blog.category_title}
                  </span>
                )}
                <h2 className="mb-3 text-xl font-bold text-gray-900">
                  {blog.title}
                </h2>
                <p className="mb-5 flex-1 text-sm leading-6 text-gray-600 line-clamp-3">
                  {blog.content}
                </p>
                <Link
                  href={`/blogs/${blog.slug}`}
                  className="inline-flex items-center font-semibold text-green-600 hover:text-green-700"
                >
                  Read More →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}


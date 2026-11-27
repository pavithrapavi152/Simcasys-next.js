import Link from "next/link";
import { getBlogBySlug } from "@/lib/blogs";

export const dynamic = "force-dynamic";

export default async function BlogDetailsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const blog = await getBlogBySlug(slug);

  if (!blog) {
    return (
      <main className="flex min-h-[70vh] items-center justify-center px-6">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900">Blog Not Found</h1>
          <Link
            href="/blogs"
            className="mt-6 inline-block rounded-lg bg-green-600 px-5 py-3 font-semibold text-white hover:bg-green-700"
          >
            Back to Blogs
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-[calc(100vh-4rem)] bg-gray-100 px-6 py-12">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-2xl bg-white shadow-md">
        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="h-80 w-full object-cover"
          />
        )}
        <div className="p-8 md:p-10">
          <Link
            href="/blogs"
            className="mb-4 inline-block text-sm font-semibold text-green-600 hover:text-green-700"
          >
            ← Back to Blogs
          </Link>
          {blog.category_title && (
            <span className="ml-4 inline-block rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
              {blog.category_title}
            </span>
          )}
          <h1 className="mb-6 text-3xl font-bold text-gray-900 md:text-4xl">
            {blog.title}
          </h1>
          <div className="whitespace-pre-line text-lg leading-8 text-gray-700">
            {blog.content}
          </div>
        </div>
      </article>
    </main>
  );
}


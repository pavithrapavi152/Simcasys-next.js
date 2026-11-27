import Link from "next/link";
import { FileText, FolderOpen, Users } from "lucide-react";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

async function getStats() {
  if (!process.env.DATABASE_URL) {
    return { blogs: 0, categories: 0, resumes: 0, dbConnected: false };
  }
  try {
    const [blogs, categories, resumes] = await Promise.all([
      prisma.blog.count(),
      prisma.category.count(),
      prisma.resume.count(),
    ]);
    return { blogs, categories, resumes, dbConnected: true };
  } catch {
    return { blogs: 0, categories: 0, resumes: 0, dbConnected: false };
  }
}

export default async function AdminOverviewPage() {
  const stats = await getStats();

  const cards = [
    {
      title: "Published & Draft Blogs",
      value: stats.blogs,
      href: "/admin/blogs",
      icon: FileText,
      action: "Manage Blogs",
    },
    {
      title: "Blog Categories",
      value: stats.categories,
      href: "/admin/categories",
      icon: FolderOpen,
      action: "Manage Categories",
    },
    {
      title: "Candidate Resumes",
      value: stats.resumes,
      href: "/admin/resumes",
      icon: Users,
      action: "View Resumes",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Admin <span className="text-green-600">Overview</span>
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Manage Simcasys blogs, categories, media uploads, and candidate
          resumes.
        </p>
      </div>

      {!stats.dbConnected && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-4 text-sm text-amber-800">
          Database is not connected yet. Configure <code>DATABASE_URL</code> for
          Azure SQL to enable live persistence.
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.title}
              className="rounded-2xl bg-white p-6 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  {card.title}
                </span>
                <div className="rounded-xl bg-green-50 p-2.5 text-green-600">
                  <Icon className="h-5 w-5" />
                </div>
              </div>
              <p className="mt-4 text-3xl font-bold text-gray-900">
                {card.value}
              </p>
              <Link
                href={card.href}
                className="mt-4 inline-block text-sm font-semibold text-green-600 hover:text-green-700"
              >
                {card.action} →
              </Link>
            </div>
          );
        })}
      </div>
    </div>
  );
}

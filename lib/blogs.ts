import { prisma } from "@/lib/prisma";

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  image: string | null;
  category_id?: string | null;
  category_title?: string | null;
  created_at?: string;
}

export const FALLBACK_BLOGS: BlogPost[] = [
  {
    id: "1",
    title: "How Technology Is Changing Modern Business",
    slug: "how-technology-is-changing-modern-business",
    content:
      "Technology is changing the way businesses work. Modern companies are using cloud computing, artificial intelligence, automation and data analytics to improve productivity and customer experience.",
    image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2",
  },
  {
    id: "2",
    title: "The Future of Artificial Intelligence",
    slug: "the-future-of-artificial-intelligence",
    content:
      "Artificial intelligence is becoming an important part of modern applications. From customer support to data analysis, AI is helping organizations automate repetitive tasks and make better decisions.",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
  },
  {
    id: "3",
    title: "Why Cloud Computing Is Important",
    slug: "why-cloud-computing-is-important",
    content:
      "Cloud computing allows businesses to store data and run applications without managing physical infrastructure. It provides scalability, flexibility and easier deployment.",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa",
  },
];

export async function getPublishedBlogs(): Promise<BlogPost[]> {
  if (!process.env.DATABASE_URL) {
    return FALLBACK_BLOGS;
  }
  try {
    const rows = await prisma.blog.findMany({
      where: { isPublished: true },
      orderBy: { createdAt: "desc" },
      include: { category: { select: { categoryTitle: true } } },
    });
    if (rows.length === 0) return FALLBACK_BLOGS;
    return rows.map((b) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      content: b.content,
      image: b.image,
      category_id: b.categoryId,
      category_title: b.category?.categoryTitle ?? null,
      created_at: b.createdAt.toISOString(),
    }));
  } catch {
    return FALLBACK_BLOGS;
  }
}

export async function getBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (process.env.DATABASE_URL) {
    try {
      const b = await prisma.blog.findUnique({
        where: { slug },
        include: { category: { select: { categoryTitle: true } } },
      });
      if (b) {
        return {
          id: b.id,
          title: b.title,
          slug: b.slug,
          content: b.content,
          image: b.image,
          category_id: b.categoryId,
          category_title: b.category?.categoryTitle ?? null,
          created_at: b.createdAt.toISOString(),
        };
      }
    } catch {
      // fall through to fallback
    }
  }
  return FALLBACK_BLOGS.find((b) => b.slug === slug) || null;
}

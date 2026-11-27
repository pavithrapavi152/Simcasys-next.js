import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getSession, requireAdmin } from "@/lib/auth";
import { isValidSlug, isValidUuid, slugify } from "@/lib/validation";

export async function GET() {
  try {
    const session = await getSession();
    const isAdmin = session?.role === "admin";

    const rows = await prisma.blog.findMany({
      where: isAdmin ? undefined : { isPublished: true },
      orderBy: { createdAt: "desc" },
      include: { category: { select: { categoryTitle: true } } },
    });

    const blogs = rows.map((b) => ({
      id: b.id,
      title: b.title,
      slug: b.slug,
      content: b.content,
      image: b.image,
      category_id: b.categoryId,
      category_title: b.category?.categoryTitle ?? null,
      adminid: b.adminId,
      is_published: b.isPublished,
      created_at: b.createdAt,
      updated_at: b.updatedAt,
    }));

    return NextResponse.json({ success: true, blogs });
  } catch (error) {
    console.error("Blog fetch error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch blogs" },
      { status: 500 },
    );
  }
}

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  try {
    const body = await request.json();
    const title = typeof body?.title === "string" ? body.title.trim() : "";
    const rawSlug = typeof body?.slug === "string" ? body.slug.trim() : "";
    const slug = rawSlug ? slugify(rawSlug) : slugify(title);
    const content = typeof body?.content === "string" ? body.content.trim() : "";
    const image = typeof body?.image === "string" && body.image.trim() ? body.image.trim() : null;
    const categoryId =
      typeof body?.category_id === "string" && body.category_id.trim()
        ? body.category_id.trim()
        : null;
    const isPublished = body?.is_published !== false;

    if (!title || !slug || !isValidSlug(slug) || !content) {
      return NextResponse.json(
        {
          success: false,
          message: "Title, valid slug, and content are required",
        },
        { status: 400 },
      );
    }

    if (categoryId && !isValidUuid(categoryId)) {
      return NextResponse.json(
        { success: false, message: "Invalid category ID" },
        { status: 400 },
      );
    }

    const created = await prisma.blog.create({
      data: {
        title,
        slug,
        content,
        image,
        categoryId,
        adminId: auth.user.id,
        isPublished,
      },
    });

    return NextResponse.json(
      {
        success: true,
        blog: {
          id: created.id,
          title: created.title,
          slug: created.slug,
          content: created.content,
          image: created.image,
          category_id: created.categoryId,
          is_published: created.isPublished,
          created_at: created.createdAt,
          updated_at: created.updatedAt,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Blog create error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to create blog" },
      { status: 500 },
    );
  }
}

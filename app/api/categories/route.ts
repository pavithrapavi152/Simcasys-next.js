import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { isValidSlug, slugify } from "@/lib/validation";

export async function GET() {
  try {
    const rows = await prisma.category.findMany({
      orderBy: { createdAt: "desc" },
    });
    const categories = rows.map((c) => ({
      CategoryId: c.categoryId,
      CategoryTitle: c.categoryTitle,
      Slug: c.slug,
      IsActive: c.isActive,
      CreatedAt: c.createdAt,
      UpdatedAt: c.updatedAt,
    }));
    return NextResponse.json({ success: true, categories });
  } catch (error) {
    console.error("Category fetch error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to fetch categories" },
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

    if (!title || !slug || !isValidSlug(slug)) {
      return NextResponse.json(
        { success: false, message: "Category title and valid slug are required" },
        { status: 400 },
      );
    }

    const c = await prisma.category.create({
      data: {
        categoryTitle: title,
        slug,
        adminId: auth.user.id,
        isActive: true,
      },
    });

    return NextResponse.json(
      {
        success: true,
        category: {
          CategoryId: c.categoryId,
          CategoryTitle: c.categoryTitle,
          Slug: c.slug,
          IsActive: c.isActive,
          CreatedAt: c.createdAt,
          UpdatedAt: c.updatedAt,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Category create error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to create category" },
      { status: 500 },
    );
  }
}

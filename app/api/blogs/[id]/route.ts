import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { isValidSlug, isValidUuid, slugify } from "@/lib/validation";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid blog ID" },
      { status: 400 },
    );
  }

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
        { success: false, message: "Title, valid slug, and content are required" },
        { status: 400 },
      );
    }

    if (categoryId && !isValidUuid(categoryId)) {
      return NextResponse.json(
        { success: false, message: "Invalid category ID" },
        { status: 400 },
      );
    }

    const updated = await prisma.blog.update({
      where: { id },
      data: { title, slug, content, image, categoryId, isPublished },
    });

    return NextResponse.json({
      success: true,
      blog: {
        id: updated.id,
        title: updated.title,
        slug: updated.slug,
        content: updated.content,
        image: updated.image,
        category_id: updated.categoryId,
        is_published: updated.isPublished,
        created_at: updated.createdAt,
        updated_at: updated.updatedAt,
      },
    });
  } catch (error) {
    console.error("Blog update error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to update blog" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid blog ID" },
      { status: 400 },
    );
  }

  try {
    await prisma.blog.delete({ where: { id } });
    return NextResponse.json({ success: true, message: "Blog deleted" });
  } catch (error) {
    console.error("Blog delete error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to delete blog" },
      { status: 404 },
    );
  }
}

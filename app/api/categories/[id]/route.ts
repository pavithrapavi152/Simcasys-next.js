import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { isValidUuid } from "@/lib/validation";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  const { id } = await params;
  if (!isValidUuid(id)) {
    return NextResponse.json(
      { success: false, message: "Invalid category ID" },
      { status: 400 },
    );
  }

  try {
    const body = await request.json();
    const isActive = Boolean(body?.isActive);
    const c = await prisma.category.update({
      where: { categoryId: id },
      data: { isActive },
    });
    return NextResponse.json({
      success: true,
      category: {
        CategoryId: c.categoryId,
        CategoryTitle: c.categoryTitle,
        Slug: c.slug,
        IsActive: c.isActive,
      },
    });
  } catch (error) {
    console.error("Category update error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to update category" },
      { status: 404 },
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
      { success: false, message: "Invalid category ID" },
      { status: 400 },
    );
  }

  try {
    await prisma.category.delete({ where: { categoryId: id } });
    return NextResponse.json({ success: true, message: "Category deleted" });
  } catch (error) {
    console.error("Category delete error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to delete category (may be in use by blogs)" },
      { status: 400 },
    );
  }
}

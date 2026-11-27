import { NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { uploadBlob } from "@/lib/azureBlob";
import {
  detectImageMime,
  MAX_FILE_SIZE_BYTES,
  sanitizeFilename,
} from "@/lib/validation";

export async function POST(request: Request) {
  const auth = await requireAdmin();
  if ("error" in auth) return auth.error;

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { success: false, message: "Please select an image file" },
        { status: 400 },
      );
    }

    if (file.size > MAX_FILE_SIZE_BYTES) {
      return NextResponse.json(
        { success: false, message: "Image must be 5 MB or smaller" },
        { status: 400 },
      );
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const mime = detectImageMime(buffer);
    if (!mime) {
      return NextResponse.json(
        {
          success: false,
          message: "Only PNG, JPEG, and WEBP images are allowed",
        },
        { status: 400 },
      );
    }

    const blobName = `cms-${Date.now()}-${sanitizeFilename(file.name)}`;
    const url = await uploadBlob("images", blobName, buffer, mime);

    return NextResponse.json({ success: true, url, blobName }, { status: 201 });
  } catch (error) {
    console.error("Image upload error:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { success: false, message: "Failed to upload image" },
      { status: 500 },
    );
  }
}


import type { NextApiRequest, NextApiResponse } from "next";
import { authenticateAdminRequest } from "../../../lib/admin-auth";
import { getSupabaseAdminClient } from "../../../lib/supabase-admin";

const STORAGE_BUCKET = process.env.SUPABASE_STORAGE_BUCKET || "site-media";
const MAX_FILE_SIZE_BYTES = 8 * 1024 * 1024;
const ALLOWED_FOLDERS = new Set(["free-sessions", "courses", "blogs"]);
const MIME_TO_EXTENSION: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

function slugify(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function parseDataUrl(dataUrl: string) {
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);

  if (!match) {
    throw new Error("Only JPG, PNG, and WEBP images are supported.");
  }

  const [, mimeType, base64] = match;
  const buffer = Buffer.from(base64, "base64");

  if (!buffer.length) {
    throw new Error("Uploaded image was empty.");
  }

  if (buffer.length > MAX_FILE_SIZE_BYTES) {
    throw new Error("Image must be 8MB or smaller.");
  }

  return { mimeType, buffer };
}

async function ensureBucket() {
  const supabase = getSupabaseAdminClient();

  if (!supabase) {
    throw new Error("Supabase admin client is not configured.");
  }

  const { data: buckets, error: listError } = await supabase.storage.listBuckets();

  if (listError) {
    throw new Error(listError.message);
  }

  const exists = (buckets ?? []).some((bucket) => bucket.name === STORAGE_BUCKET);

  if (!exists) {
    const { error: createError } = await supabase.storage.createBucket(STORAGE_BUCKET, {
      public: true,
      fileSizeLimit: `${MAX_FILE_SIZE_BYTES}`,
      allowedMimeTypes: Object.keys(MIME_TO_EXTENSION),
    });

    if (createError) {
      throw new Error(createError.message);
    }
  }

  return supabase;
}

export const config = {
  api: {
    bodyParser: {
      sizeLimit: "12mb",
    },
  },
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Method not allowed." });
  }

  const auth = await authenticateAdminRequest(req);

  if (!auth.ok) {
    return res.status(auth.status).json({ error: auth.message });
  }

  try {
    const folder = typeof req.body?.folder === "string" ? req.body.folder.trim() : "";
    const filename = typeof req.body?.filename === "string" ? req.body.filename.trim() : "";
    const dataUrl = typeof req.body?.dataUrl === "string" ? req.body.dataUrl.trim() : "";

    if (!ALLOWED_FOLDERS.has(folder)) {
      return res.status(400).json({ error: "Upload folder is invalid." });
    }

    if (!filename || !dataUrl) {
      return res.status(400).json({ error: "Image file is required." });
    }

    const { mimeType, buffer } = parseDataUrl(dataUrl);
    const extension = MIME_TO_EXTENSION[mimeType];
    const safeFilename = slugify(filename.replace(/\.[a-z0-9]+$/i, "")) || "image";
    const objectPath = `${folder}/${Date.now()}-${safeFilename}.${extension}`;
    const supabase = await ensureBucket();

    const { error: uploadError } = await supabase.storage
      .from(STORAGE_BUCKET)
      .upload(objectPath, buffer, {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      return res.status(400).json({ error: uploadError.message });
    }

    const { data } = supabase.storage.from(STORAGE_BUCKET).getPublicUrl(objectPath);

    return res.status(200).json({
      message: "Image uploaded.",
      bucket: STORAGE_BUCKET,
      objectPath,
      publicUrl: data.publicUrl,
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to upload image.";
    return res.status(400).json({ error: message });
  }
}

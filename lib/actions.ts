"use server";

import { Document } from "./types";

export async function uploadDocumentAction(formData: FormData): Promise<Document> {
  const file = formData.get("file");
  if (!file) {
    throw new Error("No file provided");
  }

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const apiKey = process.env.UPLOAD_API_KEY;

  if (!apiKey) {
    throw new Error("Upload API key is not configured on the server");
  }

  // Forward the formData to the FastAPI backend with the secret key
  const res = await fetch(`${API_BASE}/documents/upload`, {
    method: "POST",
    headers: { "X-API-Key": apiKey },
    body: formData,
  });

  if (!res.ok) {
    throw new Error(`Failed to upload document: ${res.statusText}`);
  }

  return res.json();
}

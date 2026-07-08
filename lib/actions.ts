"use server";

import { Document } from "./types";

export async function uploadDocumentAction(formData: FormData): Promise<{ error?: string, data?: Document }> {
  const file = formData.get("file");
  if (!file) {
    return { error: "No file provided" };
  }

  const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";
  const apiKey = process.env.UPLOAD_API_KEY;

  if (!apiKey) {
    return { error: "Upload API key is not configured on the server" };
  }

  try {
    // Forward the formData to the FastAPI backend with the secret key
    const res = await fetch(`${API_BASE}/documents/upload`, {
      method: "POST",
      headers: { "X-API-Key": apiKey },
      body: formData,
    });

    if (!res.ok) {
      let errorMsg = `Failed to upload document: ${res.statusText}`;
      try {
        const errBody = await res.json();
        if (errBody && errBody.detail) {
          errorMsg = errBody.detail;
        }
      } catch (e) {}
      return { error: errorMsg };
    }

    const data = await res.json();
    return { data };
  } catch (error: any) {
    return { error: error.message || "An unexpected error occurred during upload" };
  }
}

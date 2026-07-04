import { Conversation, Message, TraceData, Source, Document } from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export async function sendQuery(query: string, conversationId?: string, userId: string = "default_user"): Promise<{
  conversationId: string;
  answer: string;
  sources: Source[];
  traceData: TraceData;
}> {
  const res = await fetch(`${API_BASE}/documents/query`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query, conversation_id: conversationId, user_id: userId }),
  });

  if (!res.ok) {
    throw new Error(`Failed to send query: ${res.statusText}`);
  }
  return res.json();
}

export async function getConversations(userId: string = "default_user"): Promise<Conversation[]> {
  const res = await fetch(`${API_BASE}/documents/conversations?user_id=${userId}`);
  if (!res.ok) {
    throw new Error(`Failed to fetch conversations: ${res.statusText}`);
  }
  return res.json();
}

export async function getMessages(conversationId: string): Promise<Message[]> {
  const res = await fetch(`${API_BASE}/documents/conversations/${conversationId}/messages`);
  if (!res.ok) {
    throw new Error(`Failed to fetch messages: ${res.statusText}`);
  }
  return res.json();
}

export async function getDocuments(): Promise<Document[]> {
  const res = await fetch(`${API_BASE}/documents`);
  if (!res.ok) {
    throw new Error(`Failed to fetch documents: ${res.statusText}`);
  }
  return res.json();
}

export async function deleteDocument(docId: string): Promise<void> {
  const res = await fetch(`${API_BASE}/documents/${docId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(`Failed to delete document: ${res.statusText}`);
  }
}

export async function deleteConversation(conversationId: string, userId: string = "default_user"): Promise<void> {
  const res = await fetch(`${API_BASE}/documents/conversations/${conversationId}?user_id=${userId}`, {
    method: "DELETE",
  });
  if (!res.ok) {
    throw new Error(`Failed to delete conversation: ${res.statusText}`);
  }
}

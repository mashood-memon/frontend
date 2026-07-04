"use client";

import { useEffect, useState } from "react";
import Sidebar from "./Sidebar";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { usePathname, useRouter } from "next/navigation";
import { Conversation } from "@/lib/types";
import { getConversations, deleteConversation } from "@/lib/api";

export default function SidebarWrapper() {
  const pathname = usePathname();
  const router = useRouter();
  const currentView = pathname === "/documents" ? "documents" : "chat";
  
  // Extract active conversation ID from the URL pathname if it's not the root or /documents
  // e.g., pathname === "/1234" -> "1234"
  const activeConversationId = (pathname !== "/" && pathname !== "/documents") 
    ? pathname.replace("/", "") 
    : undefined;

  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [conversationToDelete, setConversationToDelete] = useState<string | null>(null);

  useEffect(() => {
    getConversations().then((data) => {
      // Sort by updatedAt descending
      const sorted = data.sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
      setConversations(sorted);
    }).catch((err) => {
      console.error("Failed to fetch conversations:", err);
    });
  }, [pathname]); // Refresh when pathname changes (e.g. after a new chat is created)

  async function confirmDeleteConversation() {
    if (!conversationToDelete) return;

    try {
      await deleteConversation(conversationToDelete);
      setConversations(prev => prev.filter(c => c.id !== conversationToDelete));
      if (activeConversationId === conversationToDelete) {
        router.push("/");
      }
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to delete conversation");
    } finally {
      setConversationToDelete(null);
    }
  }

  return (
    <>
      <Sidebar 
        conversations={conversations} 
        currentView={currentView} 
        activeConversationId={activeConversationId} 
        onDeleteConversation={setConversationToDelete}
      />
      <ConfirmDialog
        isOpen={conversationToDelete !== null}
        title="Delete Conversation"
        description="Are you sure you want to delete this chat history? This action cannot be undone."
        onConfirm={confirmDeleteConversation}
        onCancel={() => setConversationToDelete(null)}
        confirmText="Delete Chat"
      />
    </>
  );
}

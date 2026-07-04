"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Message } from "@/lib/types";
import MessageBubbleUser from "@/components/chat/MessageBubbleUser";
import ChatInput from "@/components/chat/ChatInput";
import { sendQuery } from "@/lib/api";

export default function ChatPage() {
  const router = useRouter();
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSend(query: string) {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
      createdAt: new Date().toISOString()
    };
    setMessages([userMsg]);
    setIsLoading(true);
    setError(null);

    try {
      const result = await sendQuery(query);
      router.push(`/${result.conversationId}`);
    } catch (err: any) {
      console.error(err);
      setError("Docintel encountered an error. Please try again.");
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col h-full relative">
      <header className="h-[60px] flex-shrink-0 border-b border-border flex items-center justify-between px-6 bg-bg">
        <h1 className="text-[15px] font-medium text-text">New Conversation</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
        <div className="max-w-[760px] mx-auto w-full pb-10 h-full">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-center">
              <div className="w-12 h-12 rounded-xl bg-accent flex items-center justify-center text-bg font-bold font-mono text-xl mb-6">
                DI
              </div>
              <h2 className="text-2xl font-medium text-text mb-2">Docintel</h2>
              <p className="text-text-dim text-[14.5px]">Your docs, queryable.</p>
            </div>
          ) : (
            <div className="flex flex-col">
              {messages.map((msg) => (
                <MessageBubbleUser key={msg.id} content={msg.content} />
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-[13px] text-text-dim font-mono mb-6">
                  <span className="text-accent animate-pulse">●</span>
                  <span className="animate-pulse">Docintel is thinking...</span>
                </div>
              )}
              {error && (
                <div className="text-[13px] text-accent p-4 border border-accent/20 rounded-lg bg-accent/5 font-medium mb-6">
                  {error}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="p-6 bg-bg border-t border-border mt-auto">
        <ChatInput onSend={handleSend} disabled={isLoading} />
      </div>
    </div>
  );
}

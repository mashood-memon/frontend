"use client";

import { useEffect, useState, use } from "react";
import { Message } from "@/lib/types";
import MessageBubbleUser from "@/components/chat/MessageBubbleUser";
import MessageAI from "@/components/chat/MessageAI";
import ChatInput from "@/components/chat/ChatInput";
import { sendQuery, getMessages } from "@/lib/api";

export default function ConversationPage({ params }: { params: Promise<{ conversationId: string }> }) {
  const { conversationId } = use(params);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoadingHistory, setIsLoadingHistory] = useState(true);
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setIsLoadingHistory(true);
    getMessages(conversationId)
      .then((data) => {
        // Assume API returns ascending chronological order, or sort it if needed
        setMessages(data);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load conversation history.");
      })
      .finally(() => {
        setIsLoadingHistory(false);
      });
  }, [conversationId]);

  async function handleSend(query: string) {
    const userMsg: Message = {
      id: crypto.randomUUID(),
      role: "user",
      content: query,
      createdAt: new Date().toISOString()
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);
    setError(null);

    try {
      const result = await sendQuery(query, conversationId);
      const aiMsg: Message = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: result.answer,
        sources: result.sources,
        traceData: result.traceData,
        createdAt: new Date().toISOString()
      };
      setMessages((prev) => [...prev, aiMsg]);
    } catch (err: any) {
      console.error(err);
      setError("Docintel encountered an error. Please try again.");
    } finally {
      setIsSending(false);
    }
  }

  return (
    <div className="flex flex-col h-full relative">
      <header className="h-[60px] flex-shrink-0 border-b border-border flex items-center justify-between px-6 bg-bg">
        <h1 className="text-[15px] font-medium text-text">Conversation</h1>
      </header>

      <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
        <div className="max-w-[760px] mx-auto w-full pb-10 min-h-full flex flex-col justify-end">
          {isLoadingHistory ? (
            <div className="flex-1 flex items-center justify-center text-[13px] text-text-faint">
              Loading conversation...
            </div>
          ) : (
            <div className="flex flex-col mt-auto">
              {messages.map((msg) => (
                msg.role === "user" ? (
                  <MessageBubbleUser key={msg.id} content={msg.content} />
                ) : (
                  <MessageAI 
                    key={msg.id} 
                    content={msg.content} 
                    traceData={msg.traceData} 
                    sources={msg.sources} 
                  />
                )
              ))}
              
              {isSending && (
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

      <div className="p-6 bg-bg border-t border-border mt-auto shrink-0">
        <ChatInput onSend={handleSend} disabled={isSending || isLoadingHistory} />
      </div>
    </div>
  );
}

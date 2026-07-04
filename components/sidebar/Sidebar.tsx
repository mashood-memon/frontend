"use client";

import { useState } from "react";
import Link from "next/link";
import { FileText, MessageSquarePlus, MessageSquare, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import ChatListItem from "./ChatListItem";
import NavItem from "./NavItem";
import { Conversation } from "@/lib/types";

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId?: string;
  currentView: "chat" | "documents";
  onDeleteConversation?: (id: string) => void;
}

export default function Sidebar({ conversations, activeConversationId, currentView, onDeleteConversation }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const widthClass = isCollapsed ? "w-[68px]" : "w-[260px]";

  return (
    <div className={`${widthClass} flex-shrink-0 bg-panel border-r border-border h-full flex flex-col transition-all duration-300 overflow-hidden`}>
      {/* Brand Header */}
      <div className={`p-4 flex ${isCollapsed ? 'flex-col gap-4 items-center justify-center py-6' : 'items-center justify-between'} border-b border-border-soft min-h-[60px]`}>
        <div className="flex items-center gap-2 overflow-hidden">
          <div className="w-6 h-6 shrink-0 rounded bg-accent flex items-center justify-center text-bg font-bold font-mono text-[11px]">
            DI
          </div>
          {!isCollapsed && <span className="font-mono text-[13px] font-medium text-text whitespace-nowrap">Docintel</span>}
        </div>
        <button 
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-text-faint hover:text-text-dim transition-colors shrink-0"
        >
          {isCollapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
        </button>
      </div>

      {/* Primary Actions */}
      <div className="p-3">
        <Link
          href="/"
          title={isCollapsed ? "New Conversation" : undefined}
          className={`flex items-center ${isCollapsed ? 'justify-center px-0' : 'gap-2 px-3'} py-2 rounded-md bg-accent text-bg hover:bg-accent-dim transition-colors text-[13px] font-medium`}
        >
          <MessageSquarePlus size={16} className="shrink-0" />
          {!isCollapsed && <span className="whitespace-nowrap overflow-hidden">New Conversation</span>}
        </Link>
      </div>

      {/* Main Navigation */}
      <div className="px-3 pb-3 border-b border-border-soft space-y-1">
        <NavItem
          href="/"
          icon={<MessageSquare size={16} />}
          label="Conversations"
          isActive={currentView === "chat"}
          isCollapsed={isCollapsed}
        />
        <NavItem
          href="/documents"
          icon={<FileText size={16} />}
          label="Documents"
          isActive={currentView === "documents"}
          isCollapsed={isCollapsed}
        />
      </div>

      {/* Chat History */}
      <div className="flex-1 overflow-y-auto p-3 overflow-x-hidden">
        {!isCollapsed && (
          <div className="text-[10px] font-medium tracking-[0.08em] uppercase text-text-faint mb-2 px-3 whitespace-nowrap">
            Recent
          </div>
        )}
        <div className="space-y-1">
          {conversations.map((conv) => (
            <ChatListItem
              key={conv.id}
              id={conv.id}
              title={conv.title}
              isActive={activeConversationId === conv.id}
              isCollapsed={isCollapsed}
              onDelete={onDeleteConversation ? () => onDeleteConversation(conv.id) : undefined}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

import { MessageSquare, Trash2 } from "lucide-react";
import Link from "next/link";

interface ChatListItemProps {
  id: string;
  title: string;
  isActive: boolean;
  isCollapsed?: boolean;
  onDelete?: () => void;
}

export default function ChatListItem({ id, title, isActive, isCollapsed, onDelete }: ChatListItemProps) {
  return (
    <Link
      href={`/${id}`}
      title={isCollapsed ? title : undefined}
      className={`group flex items-center justify-between px-3 py-2 rounded-md text-[13px] transition-colors ${
        isActive
          ? "bg-panel-raised text-text font-medium"
          : "text-text-dim hover:bg-panel-raised hover:text-text"
      }`}
    >
      <div className={`flex items-center ${isCollapsed ? 'justify-center w-full' : 'gap-3 overflow-hidden'}`}>
        <MessageSquare size={16} className={isActive ? "text-accent shrink-0" : "text-text-faint shrink-0"} />
        {!isCollapsed && <span className="truncate">{title}</span>}
      </div>
      {!isCollapsed && onDelete && (
        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onDelete();
          }}
          className="opacity-0 group-hover:opacity-100 transition-all text-text-faint hover:text-red-400 hover:bg-red-400/10 p-1.5 rounded-full shrink-0 cursor-pointer"
        >
          <Trash2 size={16} />
        </button>
      )}
    </Link>
  );
}

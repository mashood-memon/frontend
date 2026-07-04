"use client";

import { useState, KeyboardEvent, useRef } from "react";
import { ArrowUp } from "lucide-react";

interface ChatInputProps {
  onSend: (msg: string) => void;
  disabled?: boolean;
}

export default function ChatInput({ onSend, disabled }: ChatInputProps) {
  const [text, setText] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    if (text.trim() && !disabled) {
      onSend(text.trim());
      setText("");
      if (textareaRef.current) {
        textareaRef.current.style.height = "90px";
      }
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    e.target.style.height = "90px";
    e.target.style.height = `${Math.min(e.target.scrollHeight, 200)}px`;
  };

  return (
    <div className="w-full max-w-[760px] mx-auto relative bg-panel-raised border border-border rounded-[12px] focus-within:border-border-soft transition-colors shadow-sm">
      <textarea
        ref={textareaRef}
        value={text}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder="Ask a question..."
        disabled={disabled}
        className="w-full bg-transparent pl-4 pr-4 pt-4 pb-14 text-[14.5px] text-text placeholder:text-text-faint resize-none focus:outline-none min-h-[90px] max-h-[200px] disabled:opacity-50"
        rows={1}
      />
      <div className="absolute right-3 bottom-3">
        <button
          onClick={handleSend}
          disabled={disabled || !text.trim()}
          className="p-2 bg-accent hover:bg-accent-dim text-bg rounded-md disabled:opacity-50 transition-colors flex items-center justify-center"
        >
          <ArrowUp size={18} strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}

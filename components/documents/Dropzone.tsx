"use client";

import { UploadCloud } from "lucide-react";
import { useState, useRef, DragEvent, ChangeEvent } from "react";

interface DropzoneProps {
  onDrop: (file: File) => void;
  accept?: string;
  maxSizeMb?: number;
}

export default function Dropzone({ onDrop, accept = ".pdf,.md,.txt", maxSizeMb = 20 }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const processFile = (file: File) => {
    if (file.size > maxSizeMb * 1024 * 1024) {
      alert(`File too large. Max size is ${maxSizeMb}MB`);
      return;
    }
    onDrop(file);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  return (
    <div
      onClick={() => inputRef.current?.click()}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`w-full border-2 border-dashed rounded-lg p-10 flex flex-col items-center justify-center cursor-pointer transition-colors ${
        isDragging
          ? "border-accent bg-accent/5"
          : "border-border-soft hover:border-border hover:bg-panel-raised"
      }`}
    >
      <input
        type="file"
        ref={inputRef}
        onChange={handleChange}
        accept={accept}
        className="hidden"
      />
      <div className={`p-3 rounded-full mb-4 ${isDragging ? "bg-accent/20 text-accent" : "bg-panel border border-border text-text-dim"}`}>
        <UploadCloud size={24} />
      </div>
      <p className="text-[14.5px] font-medium text-text mb-1">
        Click to upload or drag and drop
      </p>
      <p className="text-[13px] text-text-dim">
        PDF, TXT, or MD (max. {maxSizeMb}MB)
      </p>
    </div>
  );
}

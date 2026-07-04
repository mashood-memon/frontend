import React from "react";
import { AlertTriangle, X } from "lucide-react";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  onConfirm: () => void;
  onCancel: () => void;
  confirmText?: string;
  cancelText?: string;
}

export default function ConfirmDialog({
  isOpen,
  title,
  description,
  onConfirm,
  onCancel,
  confirmText = "Delete",
  cancelText = "Cancel"
}: ConfirmDialogProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="bg-panel border border-border rounded-lg shadow-2xl w-[400px] max-w-[90vw] overflow-hidden flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-5 flex items-start gap-4">
          <div className="p-2 bg-red-500/10 text-red-400 rounded-full shrink-0">
            <AlertTriangle size={20} />
          </div>
          <div className="flex-1 pt-1">
            <h3 className="text-[15px] font-medium text-text mb-1.5">{title}</h3>
            <p className="text-[13px] text-text-dim leading-relaxed">
              {description}
            </p>
          </div>
          <button 
            onClick={onCancel}
            className="text-text-faint hover:text-text-dim transition-colors shrink-0 p-1 rounded hover:bg-panel-raised cursor-pointer"
          >
            <X size={16} />
          </button>
        </div>
        <div className="p-4 border-t border-border bg-panel-raised flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="px-4 py-2 text-[13px] font-medium text-text-dim hover:text-text hover:bg-panel rounded transition-colors cursor-pointer"
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 text-[13px] font-medium bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded transition-colors cursor-pointer"
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
}

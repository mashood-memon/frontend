interface MessageBubbleUserProps {
  content: string;
}

export default function MessageBubbleUser({ content }: MessageBubbleUserProps) {
  return (
    <div className="flex justify-end w-full mb-6">
      <div className="bg-panel-raised border border-border px-5 py-3 rounded-bubble text-[14.5px] leading-relaxed max-w-[85%] whitespace-pre-wrap">
        {content}
      </div>
    </div>
  );
}

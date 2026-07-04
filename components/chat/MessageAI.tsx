import TraceBar from "./TraceBar";
import { TraceData, Source } from "@/lib/types";

interface MessageAIProps {
  content: string;
  traceData?: TraceData;
  sources?: Source[];
}

export default function MessageAI({ content, traceData, sources }: MessageAIProps) {
  return (
    <div className="flex flex-col w-full mb-6">
      <div className="text-[14.5px] leading-relaxed text-text font-sans">
        {/* Simple rendering for now. Could use markdown parser later */}
        {content.split('\n').map((line, i) => (
          <p key={i} className="mb-4 last:mb-0 min-h-[1em]">{line}</p>
        ))}
      </div>
      
      {traceData && (
        <TraceBar traceData={traceData} sources={sources} />
      )}
    </div>
  );
}

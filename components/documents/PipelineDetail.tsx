interface PipelineDetailProps {
  chunksIndexed: number;
  chunksTotal: number;
  pagesEmbedded: number;
  pagesTotal: number;
  bm25Ready: boolean;
}

export default function PipelineDetail({
  chunksIndexed,
  chunksTotal,
  pagesEmbedded,
  pagesTotal,
  bm25Ready
}: PipelineDetailProps) {
  return (
    <div className="flex items-center gap-4 text-[11px] font-mono text-text-dim mt-3 border-t border-border-soft pt-3">
      <div className="flex items-center gap-1.5">
        <span className={pagesEmbedded === pagesTotal ? "text-sage" : "text-accent"}>●</span>
        <span>Embed: {pagesEmbedded}/{pagesTotal}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={chunksIndexed === chunksTotal ? "text-sage" : "text-accent"}>●</span>
        <span>Vector: {chunksIndexed}/{chunksTotal}</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className={bm25Ready ? "text-sage" : "text-accent"}>●</span>
        <span>BM25: {bm25Ready ? "Ready" : "Building..."}</span>
      </div>
    </div>
  );
}

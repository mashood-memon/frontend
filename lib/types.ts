export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  sources?: Source[];
  traceData?: TraceData;
  createdAt: string;
}

export interface Source {
  filename: string;
  page: number;
  section?: string;
}

export interface TraceData {
  retries: number;
  maxRetries: number;
  relevanceScore: number;
  rewrittenQuery?: string;
  steps: TraceStep[];
}

export interface TraceStep {
  name: "classify_intent" | "retrieve" | "grade" | "rewrite" | "generate";
  status: "normal" | "retry";
}

export interface Conversation {
  id: string;
  title: string;
  updatedAt: string;
}

export interface Document {
  docId: string;
  filename: string;
  pageCount: number;
  sizeMb: number;
  uploadedAt: string;
  status: "processing" | "ready";
  pipelineStats?: {
    chunksIndexed: number;
    chunksTotal: number;
    pagesEmbedded: number;
    pagesTotal: number;
    bm25Ready: boolean;
  };
}

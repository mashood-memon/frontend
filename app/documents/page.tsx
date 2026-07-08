"use client";

import { useEffect, useState } from "react";
import Dropzone from "@/components/documents/Dropzone";
import DocumentCard from "@/components/documents/DocumentCard";
import ConfirmDialog from "@/components/ui/ConfirmDialog";
import { Document } from "@/lib/types";
import { getDocuments, deleteDocument } from "@/lib/api";
import { uploadDocumentAction } from "@/lib/actions";

export default function DocumentsPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [docToDelete, setDocToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchDocs();
  }, []);

  // Poll for status updates if any document is processing
  useEffect(() => {
    const hasProcessing = documents.some((d) => d.status === "processing");
    if (!hasProcessing) return;

    const intervalId = setInterval(() => {
      getDocuments()
        .then((docs) => setDocuments(docs))
        .catch(console.error);
    }, 3000);

    return () => clearInterval(intervalId);
  }, [documents]);

  async function fetchDocs() {
    try {
      const docs = await getDocuments();
      setDocuments(docs);
    } catch (err: any) {
      console.error(err);
      setError("Failed to load documents.");
    } finally {
      setIsLoading(false);
    }
  }

  async function handleDrop(file: File) {
    setIsUploading(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.append("file", file);
      const result = await uploadDocumentAction(formData);
      
      if (result.error) {
        setError(result.error);
      } else if (result.data) {
        setDocuments((prev) => [result.data!, ...prev]);
      }
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Failed to upload document.");
    } finally {
      setIsUploading(false);
    }
  }

  async function confirmDeleteDoc() {
    if (!docToDelete) return;
    
    try {
      await deleteDocument(docToDelete);
      setDocuments(prev => prev.filter(d => d.docId !== docToDelete));
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Failed to delete document.");
    } finally {
      setDocToDelete(null);
    }
  }

  return (
    <div className="flex flex-col h-full overflow-y-auto">
      <header className="h-[60px] flex-shrink-0 border-b border-border flex items-center px-6 bg-bg">
        <h1 className="text-[15px] font-medium text-text">Knowledge Base</h1>
      </header>

      <div className="p-6 max-w-[800px] mx-auto w-full">
        <div className="mb-8">
          <h2 className="text-[13px] font-mono text-text-dim uppercase tracking-wider mb-3">Upload New</h2>
          <Dropzone onDrop={handleDrop} />
          {isUploading && (
            <div className="mt-3 text-[13px] text-accent animate-pulse">Uploading document...</div>
          )}
          {error && (
            <div className="mt-3 text-[13px] text-accent font-medium">{error}</div>
          )}
        </div>

        <div>
          <h2 className="text-[13px] font-mono text-text-dim uppercase tracking-wider mb-3">Indexed Documents</h2>
          <div className="flex flex-col gap-3">
            {isLoading && <div className="text-[13px] text-text-faint p-4">Loading documents...</div>}
            {!isLoading && documents.length === 0 && !isUploading && (
              <div className="text-[13px] text-text-faint p-4 border border-border-soft rounded-lg text-center">
                No documents uploaded yet.
              </div>
            )}
            {documents.map((doc) => (
              <DocumentCard key={doc.docId} {...doc} onDelete={() => setDocToDelete(doc.docId)} />
            ))}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={docToDelete !== null}
        title="Delete Document"
        description="Are you sure you want to delete this document? This will remove all its processed knowledge and cannot be undone."
        onConfirm={confirmDeleteDoc}
        onCancel={() => setDocToDelete(null)}
        confirmText="Delete Document"
      />
    </div>
  );
}

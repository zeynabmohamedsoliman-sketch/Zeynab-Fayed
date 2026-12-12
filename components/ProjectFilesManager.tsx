"use client";

import { useCallback, useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const supabase = createClient();

type FileItem = {
  id: string;
  file_name: string;
  storage_path: string;
  mime_type: string | null;
  size_bytes: number | null;
  description: string | null;
  invoice_id: string | null;
  visibility: string;
  status: string;
  created_at: string;
};

type InvoiceItem = {
  id: string;
  invoice_number: string;
  total_amount: number;
  balance_due: number;
  status: string;
};

const inputClass =
  "w-full rounded-xl border border-[#E4E5DD] bg-white px-3 py-3 text-sm outline-none focus:border-[#8DAA22]";

export default function ProjectFilesManager({
  projectId,
}: {
  projectId: string;
}) {
  const [files, setFiles] = useState<FileItem[]>([]);
  const [invoices, setInvoices] = useState<InvoiceItem[]>([]);
  const [invoiceId, setInvoiceId] = useState("");
  const [visibility, setVisibility] = useState("internal");
  const [description, setDescription] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const loadFiles = useCallback(async () => {
    setLoading(true);
    setError("");

    const [filesRes, invoicesRes] = await Promise.all([
      supabase
        .from("project_files")
        .select("*")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false }),
      supabase
        .from("invoices")
        .select("id, invoice_number, total_amount, balance_due, status")
        .eq("project_id", projectId)
        .order("created_at", { ascending: false }),
    ]);

    if (filesRes.error) setError(filesRes.error.message);
    if (invoicesRes.error) setError(invoicesRes.error.message);

    setFiles(filesRes.data ?? []);
    setInvoices(invoicesRes.data ?? []);
    setLoading(false);
  }, [projectId]);

  useEffect(() => {
    loadFiles();
  }, [loadFiles]);

  async function uploadFile(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setNotice("");

    if (!selectedFile) {
      setError("Choose a file first.");
      return;
    }

    if (!invoiceId) {
      setError("Select the invoice required to unlock this file.");
      return;
    }

    if (selectedFile.size > 50 * 1024 * 1024) {
      setError("Maximum file size is 50 MB.");
      return;
    }

    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "image/webp",
      "text/plain",
      "text/csv",
      "application/zip",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "application/vnd.ms-powerpoint",
      "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    ];

    if (!allowedTypes.includes(selectedFile.type)) {
      setError("This file type is not supported.");
      return;
    }

    setSaving(true);

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      setError("Please sign in again.");
      setSaving(false);
      return;
    }

    const safeName = selectedFile.name
      .replace(/[^a-zA-Z0-9._-]/g, "_")
      .slice(-120);

    const storagePath =
      `${projectId}/${crypto.randomUUID()}-${safeName}`;

    const { error: uploadError } = await supabase.storage
      .from("project-files")
      .upload(storagePath, selectedFile, {
        contentType: selectedFile.type,
        upsert: false,
      });

    if (uploadError) {
      setError(uploadError.message);
      setSaving(false);
      return;
    }

    const { error: insertError } = await supabase
      .from("project_files")
      .insert({
        project_id: projectId,
        invoice_id: invoiceId,
        file_name: selectedFile.name,
        storage_path: storagePath,
        mime_type: selectedFile.type,
        size_bytes: selectedFile.size,
        description: description.trim() || null,
        visibility,
        status: "draft",
        uploaded_by: user.id,
      });

    if (insertError) {
      await supabase.storage
        .from("project-files")
        .remove([storagePath]);

      setError(insertError.message);
      setSaving(false);
      return;
    }

    setSelectedFile(null);
    setDescription("");
    setInvoiceId("");
    setVisibility("internal");

    const input = document.getElementById(
      "project-file-input"
    ) as HTMLInputElement | null;

    if (input) input.value = "";

    setNotice("File uploaded successfully as a draft.");
    await loadFiles();
    setSaving(false);
  }

  async function updateFile(
    fileId: string,
    changes: { status?: string; visibility?: string }
  ) {
    setError("");
    setNotice("");

    const { error: updateError } = await supabase
      .from("project_files")
      .update(changes)
      .eq("id", fileId)
      .eq("project_id", projectId);

    if (updateError) {
      setError(updateError.message);
      return;
    }

    setNotice("File settings updated.");
    await loadFiles();
  }

  async function deleteFile(file: FileItem) {
    if (!window.confirm(`Delete "${file.file_name}" permanently?`)) return;

    setError("");
    setNotice("");

    const { error: storageError } = await supabase.storage
      .from("project-files")
      .remove([file.storage_path]);

    if (storageError) {
      setError(storageError.message);
      return;
    }

    const { error: rowError } = await supabase
      .from("project_files")
      .delete()
      .eq("id", file.id)
      .eq("project_id", projectId);

    if (rowError) {
      setError(rowError.message);
      return;
    }

    setNotice("File deleted.");
    await loadFiles();
  }

  return (
    <div className="mt-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold">Upload project file</h3>
        <p className="mt-1 text-sm text-[#85877F]">
          Files are private. Clients can download published files only after
          the linked invoice is fully paid.
        </p>
      </div>

      <form
        onSubmit={uploadFile}
        className="grid gap-4 rounded-2xl border border-[#EEEEEA] p-5 md:grid-cols-2"
      >
        <label className="text-sm font-medium">
          Required invoice
          <select
            className={inputClass}
            value={invoiceId}
            onChange={(e) => setInvoiceId(e.target.value)}
            required
          >
            <option value="">Select invoice</option>
            {invoices.map((invoice) => (
              <option key={invoice.id} value={invoice.id}>
                {invoice.invoice_number} · {invoice.total_amount} · Balance: {invoice.balance_due}
              </option>
            ))}
          </select>
        </label>

        <label className="text-sm font-medium">
          Visibility
          <select
            className={inputClass}
            value={visibility}
            onChange={(e) => setVisibility(e.target.value)}
          >
            <option value="internal">Internal only</option>
            <option value="client">Client visible</option>
          </select>
        </label>

        <label className="text-sm font-medium md:col-span-2">
          File
          <input
            id="project-file-input"
            type="file"
            required
            className={`${inputClass} file:mr-3 file:rounded-full file:border-0 file:bg-[#F1F3E8] file:px-4 file:py-2`}
            onChange={(e) =>
              setSelectedFile(e.target.files?.[0] ?? null)
            }
          />
          <span className="mt-1 block text-xs text-[#85877F]">
            PDF, images, Office documents, CSV, TXT or ZIP. Maximum 50 MB.
          </span>
        </label>

        <label className="text-sm font-medium md:col-span-2">
          Description (optional)
          <textarea
            rows={2}
            className={inputClass}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe this deliverable..."
          />
        </label>

        {error && (
          <p className="text-sm text-red-600 md:col-span-2">{error}</p>
        )}
        {notice && (
          <p className="text-sm text-green-700 md:col-span-2">{notice}</p>
        )}

        <button
          type="submit"
          disabled={saving || invoices.length === 0}
          className="rounded-full bg-[#20221F] px-5 py-3 text-sm font-medium text-white disabled:opacity-50 md:col-span-2"
        >
          {saving ? "Uploading..." : "Upload file"}
        </button>

        {invoices.length === 0 && (
          <p className="text-sm text-amber-700 md:col-span-2">
            Create an invoice linked to this project before uploading its
            deliverables.
          </p>
        )}
      </form>

      <div>
        <h3 className="mb-3 text-lg font-semibold">
          Project files ({files.length})
        </h3>

        {loading ? (
          <p className="text-sm text-[#85877F]">Loading files...</p>
        ) : files.length === 0 ? (
          <p className="text-sm text-[#85877F]">
            No files uploaded for this project yet.
          </p>
        ) : (
          <div className="space-y-3">
            {files.map((file) => (
              <div
                key={file.id}
                className="rounded-xl border border-[#EEEEEA] p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-all font-medium">{file.file_name}</p>
                    <p className="mt-1 text-xs text-[#85877F]">
                      {file.visibility} · {file.status} ·{" "}
                      {file.size_bytes
                        ? `${(file.size_bytes / 1024 / 1024).toFixed(2)} MB`
                        : "Size unavailable"}
                    </p>
                    {file.description && (
                      <p className="mt-2 text-sm text-[#686B64]">
                        {file.description}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        updateFile(file.id, {
                          status:
                            file.status === "published"
                              ? "draft"
                              : "published",
                        })
                      }
                      className="rounded-full bg-[#F1F3E8] px-3 py-2 text-xs font-medium text-[#657A1D]"
                    >
                      {file.status === "published" ? "Unpublish" : "Publish"}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        updateFile(file.id, {
                          visibility:
                            file.visibility === "client"
                              ? "internal"
                              : "client",
                        })
                      }
                      className="rounded-full bg-[#F3F4EE] px-3 py-2 text-xs"
                    >
                      {file.visibility === "client"
                        ? "Make internal"
                        : "Show to client"}
                    </button>

                    <button
                      type="button"
                      onClick={() => deleteFile(file)}
                      className="rounded-full bg-red-50 px-3 py-2 text-xs text-red-700"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

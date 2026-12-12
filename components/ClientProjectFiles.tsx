"use client";

import { useState } from "react";
import { getProjectFileDownloadUrl } from "@/app/project-file-actions";

type ProjectFile = {
  id: string;
  project_id: string;
  invoice_id: string | null;
  file_name: string;
  description: string | null;
  size_bytes: number | null;
  created_at: string;
};

type Invoice = {
  id: string;
  total_amount: number | string;
  amount_paid: number | string;
  balance_due: number | string;
};

type Project = {
  id: string;
  project_name: string;
};

export default function ClientProjectFiles({
  files,
  invoices,
  projects,
}: {
  files: ProjectFile[];
  invoices: Invoice[];
  projects: Project[];
}) {
  const [downloading, setDownloading] = useState<string | null>(null);
  const [error, setError] = useState("");

  async function downloadFile(fileId: string) {
    setDownloading(fileId);
    setError("");

    try {
      const result = await getProjectFileDownloadUrl(fileId);

      if ("error" in result) {
        setError(result.error ?? "Failed to download file.");
        return;
      }

      window.location.assign(result.url);
    } catch {
      setError("Could not download this file. Please try again.");
    } finally {
      setDownloading(null);
    }
  }

  function isPaid(invoiceId: string | null) {
    if (!invoiceId) return false;

    const invoice = invoices.find((item) => item.id === invoiceId);
    if (!invoice) return false;

    return (
      Number(invoice.total_amount) > 0 &&
      Number(invoice.amount_paid) >= Number(invoice.total_amount) &&
      Number(invoice.balance_due) <= 0
    );
  }

  return (
    <div className="mt-4 space-y-4">
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700">
          {error}
        </p>
      )}

      {files.length === 0 ? (
        <p className="text-sm text-gray-600">
          No deliverables have been published yet.
        </p>
      ) : (
        files.map((file) => {
          const paid = isPaid(file.invoice_id);
          const project = projects.find(
            (item) => item.id === file.project_id
          );

          return (
            <div
              key={file.id}
              className="rounded-xl border border-black/10 p-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p className="break-all font-semibold">
                    {file.file_name}
                  </p>

                  <p className="mt-1 text-xs text-gray-500">
                    {project?.project_name ?? "Project deliverable"}
                    {" · "}
                    {new Date(file.created_at).toLocaleDateString("en-GB")}
                    {file.size_bytes
                      ? ` · ${(file.size_bytes / 1024 / 1024).toFixed(2)} MB`
                      : ""}
                  </p>

                  {file.description && (
                    <p className="mt-2 text-sm text-gray-600">
                      {file.description}
                    </p>
                  )}

                  <p
                    className={`mt-2 text-xs font-medium ${
                      paid ? "text-green-700" : "text-amber-700"
                    }`}
                  >
                    {paid
                      ? "Payment complete · Available"
                      : "Locked · Full invoice payment required"}
                  </p>
                </div>

                <button
                  type="button"
                  disabled={!paid || downloading === file.id}
                  onClick={() => downloadFile(file.id)}
                  className="rounded-full bg-[#20221F] px-4 py-2.5 text-xs font-medium text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  {downloading === file.id
                    ? "Preparing..."
                    : paid
                      ? "Download"
                      : "Locked"}
                </button>
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";

interface ResumeRow {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  job_role: string | null;
  created_at: string;
}

export default function AdminResumesPage() {
  const [resumes, setResumes] = useState<ResumeRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        if (data.success) setResumes(data.resumes);
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Candidate <span className="text-green-600">Resumes</span>
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Resumes uploaded by job applicants are stored privately in Azure Blob
          Storage.
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl bg-white shadow-sm">
        {loading ? (
          <p className="p-6 text-sm text-gray-500">Loading resumes...</p>
        ) : resumes.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">
            No candidate resumes submitted yet.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-gray-100 bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-6 py-3">Candidate</th>
                  <th className="px-6 py-3">Email</th>
                  <th className="px-6 py-3">Phone</th>
                  <th className="px-6 py-3">Role</th>
                  <th className="px-6 py-3">Submitted</th>
                  <th className="px-6 py-3 text-right">Resume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {resumes.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 font-semibold text-gray-900">
                      {r.full_name}
                    </td>
                    <td className="px-6 py-4 text-gray-600">{r.email}</td>
                    <td className="px-6 py-4 text-gray-600">{r.phone}</td>
                    <td className="px-6 py-4 text-gray-600">
                      {r.job_role || "General"}
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {new Date(r.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <a
                        href={`/api/resumes/${r.id}/download`}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-green-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-green-700"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download PDF
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}


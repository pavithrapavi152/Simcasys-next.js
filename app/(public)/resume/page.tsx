"use client";

import { useState } from "react";

export default function ResumePage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobRole, setJobRole] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!resumeFile) {
      setStatus({ type: "error", text: "Please upload your PDF resume." });
      return;
    }

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("name", name.trim());
      formData.append("email", email.trim());
      formData.append("phone", phone.trim());
      formData.append("jobRole", jobRole.trim());
      formData.append("resume", resumeFile);

      const response = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });
      const result = await response.json();

      if (response.ok && result.success) {
        setStatus({
          type: "success",
          text: result.message || "Resume submitted successfully!",
        });
        setName("");
        setEmail("");
        setPhone("");
        setJobRole("");
        setResumeFile(null);
        const fileInput = document.getElementById(
          "resume-upload",
        ) as HTMLInputElement | null;
        if (fileInput) fileInput.value = "";
      } else {
        setStatus({
          type: "error",
          text: result.message || "Resume submission failed.",
        });
      }
    } catch {
      setStatus({
        type: "error",
        text: "Unable to reach server. Please try again.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gray-100 px-4 py-12">
      <div className="w-full max-w-lg rounded-2xl bg-white p-8 shadow-lg">
        <h1 className="mb-2 text-center text-3xl font-bold text-gray-900">
          Apply for a <span className="text-green-600">Job</span>
        </h1>
        <p className="mb-6 text-center text-sm text-gray-500">
          Upload your PDF resume (max 5 MB) and our hiring team will review it.
        </p>

        {status && (
          <div
            className={`mb-5 rounded-lg px-4 py-3 text-sm font-medium ${
              status.type === "success"
                ? "bg-green-50 text-green-700"
                : "bg-red-50 text-red-700"
            }`}
          >
            {status.text}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="candidate-name"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Full Name
            </label>
            <input
              id="candidate-name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="candidate-email"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Email
            </label>
            <input
              id="candidate-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="candidate-phone"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Phone Number
            </label>
            <input
              id="candidate-phone"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="candidate-role"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Job Role
            </label>
            <input
              id="candidate-role"
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              placeholder="e.g., Full Stack Developer, Cloud Engineer"
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 outline-none focus:border-green-600 focus:ring-1 focus:ring-green-600"
            />
          </div>

          <div>
            <label
              htmlFor="resume-upload"
              className="mb-1 block text-sm font-medium text-gray-700"
            >
              Resume (PDF only, max 5 MB)
            </label>
            <input
              id="resume-upload"
              type="file"
              accept=".pdf,application/pdf"
              required
              onChange={(e) => setResumeFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm text-gray-700 file:mr-4 file:rounded-md file:border-0 file:bg-green-50 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-green-700 hover:file:bg-green-100"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white transition hover:bg-green-700 disabled:opacity-60"
          >
            {loading ? "Uploading..." : "Submit Application"}
          </button>
        </form>
      </div>
    </main>
  );
}


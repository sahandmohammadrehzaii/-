// app/tickets/page.tsx
"use client";

import { useState } from "react";

type TicketApiResponse = {
  success: boolean;
  message?: string;
  error?: string;
  ticket?: {
    id: number;
    userId: number | null;
    title: string;
    description: string;
    priority: string;
    status: string;
    imageUrl: string | null;
  };
};

// !!! مهم: این مقدار را با شناسه کاربری لاگین شده جایگزین کنید !!!
// باید با TEMP_USER_ID در فایل API مطابقت داشته باشد.
const TEMP_USER_ID = "1"; // مثال: برای تست از ID '1' استفاده کنید

export default function TicketsPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("medium");
  const [image, setImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");


  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!TEMP_USER_ID) {
        setSubmitError("User ID is not set. Cannot submit ticket. Please contact support.");
        return;
    }

    if (!title.trim()) {
      setSubmitError("Ticket title is required.");
      return;
    }
    if (!description.trim()) {
      setSubmitError("Ticket description is required.");
      return;
    }

    if (loading) return;

    setLoading(true);
    setSubmitError(""); // Clear previous errors
    setSubmitMessage(""); // Clear previous messages

    try {
      const formData = new FormData();

      formData.append("title", title.trim());
      formData.append("description", description.trim());
      formData.append("priority", priority);
      formData.append("userId", TEMP_USER_ID); // !!! اضافه کردن اجباری userId !!!

      if (image) {
        formData.append("image", image);
      }

      const response = await fetch("/api/tickets", {
        method: "POST",
        body: formData,
      });

      const data = (await response.json()) as TicketApiResponse;

      if (!response.ok || !data.success) {
        throw new Error(data.error || "Ticket submission failed.");
      }

      setSubmitMessage("Ticket submitted successfully!");

      // Clear form fields after successful submission
      setTitle("");
      setDescription("");
      setPriority("medium");
      setImage(null);
      const fileInput = document.getElementById("ticket-image") as HTMLInputElement | null;
      if (fileInput) {
        fileInput.value = ""; // Clear the file input
      }

    } catch (error) {
      console.error("Ticket submit error:", error);
      setSubmitError(
        error instanceof Error
          ? error.message
          : "An unknown error occurred during ticket submission."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10">
      <div className="rounded-xl border bg-white p-6 shadow-sm">
        <h1 className="mb-2 text-2xl font-bold">Submit Ticket</h1>

        <p className="mb-6 text-sm text-gray-500">
          Submit your issue or request, with an optional image attachment.
        </p>

        {submitMessage && (
          <div className="mb-4 rounded-md bg-green-100 p-4 text-green-700">
            {submitMessage}
          </div>
        )}

        {submitError && (
          <div className="mb-4 rounded-md bg-red-100 p-4 text-red-700">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Displaying the User ID being used (read-only) */}
          <div className="space-y-2">
            <label htmlFor="userIdDisplay" className="block text-sm font-medium">
              User ID
            </label>
            <input
              id="userIdDisplay"
              type="text"
              value={TEMP_USER_ID || "Not Set"}
              readOnly
              disabled={loading}
              className="w-full rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 outline-none focus:border-black"
            />
            {!TEMP_USER_ID && (
                <p className="text-xs text-red-500 mt-1">
                    Warning: TEMP_USER_ID is not set in the client-side code. Tickets may not be associated correctly.
                </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="title" className="block text-sm font-medium">
              Ticket Title
            </label>
            <input
              id="title"
              name="title"
              type="text"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-black"
              placeholder="e.g., Login issue"
              value={title}
              disabled={loading}
              onChange={(event) => setTitle(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="description" className="block text-sm font-medium">
              Description
            </label>
            <textarea
              id="description"
              name="description"
              rows={6}
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-black"
              placeholder="Enter a detailed description of your issue..."
              value={description}
              disabled={loading}
              onChange={(event) => setDescription(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="priority" className="block text-sm font-medium">
              Priority
            </label>
            <select
              id="priority"
              name="priority"
              className="w-full rounded-lg border px-3 py-2 outline-none focus:border-black"
              value={priority}
              disabled={loading}
              onChange={(event) => setPriority(event.target.value)}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>

          <div className="space-y-2">
            <label htmlFor="ticket-image" className="block text-sm font-medium">
              Attachment Image (Optional)
            </label>
            <input
              id="ticket-image"
              name="image"
              type="file"
              accept="image/jpeg,image/png,image/webp,image/gif"
              className="w-full rounded-lg border px-3 py-2"
              disabled={loading}
              onChange={(event) => {
                const selectedFile = event.target.files?.[0] || null;
                setImage(selectedFile);
                setSubmitError(""); // Clear error when file is changed
              }}
            />
            {image ? (
              <p className="text-xs text-gray-500">
                Selected file: {image.name}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black px-4 py-2 text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Submitting..." : "Submit Ticket"}
          </button>
        </form>
      </div>
    </main>
  );
}

// app/tickets/user/page.tsx
"use client";

import { useEffect, useState } from "react";

type Ticket = {
  id: number;
  title: string;
  description: string;
  priority: "low" | "medium" | "high";
  status: "open" | "in_progress" | "closed";
  image_url: string | null;
  created_at: string;
};

export default function UserTicketsPage() {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTickets() {
      try {
        const res = await fetch("/api/tickets/user");
        const data = await res.json();
        if (data.success) {
          setTickets(data.tickets);
        }
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  if (loading) return <div className="p-10 text-center">Loading...</div>;

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold">My Tickets</h1>

      {tickets.length === 0 ? (
        <p>No tickets found.</p>
      ) : (
        <div className="overflow-hidden rounded-lg border shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50 uppercase text-gray-700">
              <tr>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Priority</th>
                <th className="px-6 py-3">Status</th>
                <th className="px-6 py-3">Created</th>
                <th className="px-6 py-3">Image</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {tickets.map((t) => (
                <tr key={t.id} className="bg-white">
                  <td className="px-6 py-4 font-medium">{t.title}</td>
                  <td className="px-6 py-4 capitalize">{t.priority}</td>
                  <td className="px-6 py-4 capitalize">{t.status}</td>
                  <td className="px-6 py-4">{new Date(t.created_at).toLocaleDateString()}</td>
<td className="px-6 py-4 font-medium">
  <a href={`/tickets/${t.id}`} className="text-black underline hover:underline">
    more
  </a>
</td>

                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}

"use client";

import { useEffect, useState, use } from "react";

type PageProps = {
  params: Promise<{
    id: string;
  }>;
};

type Ticket = {
  id: number;
  title: string;
  description: string;
  priority: string;
  status: string;
  image_url?: string;
  created_at: string;
};

export default function TicketDetailPage({ params }: PageProps) {
  const { id } = use(params);

  const [ticket, setTicket] = useState<Ticket | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;

    async function fetchTicket() {
      try {
        setLoading(true);

        const res = await fetch(`/api/tickets/${id}`, {
          cache: "no-store",
        });

        const data = await res.json();

        if (!res.ok) {
          throw new Error(data.error || "An error occurred.");
        }

        setTicket(data.ticket);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTicket();
  }, [id]);

  if (loading) return <div className="p-6">Loading ticket details...</div>;
  if (error) return <div className="p-6 text-red-500">Error: {error}</div>;
  if (!ticket) return <div className="p-6">Ticket not found.</div>;

  return (
    <div className="mx-auto mt-10 max-w-2xl rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">{ticket.title}</h1>
      <p className="mb-6 text-gray-700">{ticket.description}</p>

      <div className="flex gap-4 text-sm text-gray-500">
        <span>Priority: {ticket.priority}</span>
        <span>Status: {ticket.status}</span>
      </div>

      {ticket.image_url && (
        <div className="mt-6">
          <img
            src={ticket.image_url}
            alt="Ticket attachment"
            className="h-auto max-w-full rounded border"
          />
        </div>
      )}
    </div>
  );
}

"use client";

import { useState } from "react";
import Head from "next/head";
import { ColumnDef } from "@tanstack/react-table";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { DataTable } from "@/components/admin/data-table";
import { Button } from "@/components/ui/button";
import { Check, Mail, Trash2 } from "lucide-react";
import { db } from "@/db";
import { contactMessage } from "@/db/schema";
import { desc } from "drizzle-orm";

type Message = {
  id: string;
  email: string;
  contact: string | null;
  message: string;
  locale: string;
  createdAt: string;
  readAt: string | null;
};

export async function getServerSideProps() {
  const rows = await db
    .select()
    .from(contactMessage)
    .orderBy(desc(contactMessage.createdAt));
  return {
    props: {
      messages: rows.map((r) => ({
        ...r,
        createdAt: r.createdAt.toISOString(),
        readAt: r.readAt ? r.readAt.toISOString() : null,
      })),
    },
  };
}

const when = (iso: string) =>
  new Date(iso).toLocaleString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

export default function MessagesAdmin({ messages: initial }: { messages: Message[] }) {
  const [items, setItems] = useState<Message[]>(initial);

  async function toggleRead(it: Message) {
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: it.id, read: !it.readAt }),
    });
    if (!res.ok) return;
    const data = await res.json();
    setItems((xs) => xs.map((x) => (x.id === it.id ? { ...x, readAt: data.readAt } : x)));
  }

  async function remove(it: Message) {
    if (!confirm(`Delete the message from ${it.email}?`)) return;
    const res = await fetch("/api/admin/messages", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: it.id }),
    });
    if (!res.ok) return;
    setItems((xs) => xs.filter((x) => x.id !== it.id));
  }

  const columns: ColumnDef<Message>[] = [
    {
      accessorKey: "createdAt",
      header: "When",
      cell: ({ row }) => (
        <span className="font-mono text-xs text-muted-foreground whitespace-nowrap">
          {when(row.original.createdAt)}
        </span>
      ),
    },
    {
      accessorKey: "email",
      header: "Email",
      cell: ({ row }) => (
        <a
          href={`mailto:${row.original.email}`}
          className="text-sm text-foreground hover:text-emerald-400 flex items-center gap-1.5"
        >
          <Mail className="w-3.5 h-3.5" />
          {row.original.email}
        </a>
      ),
    },
    {
      accessorKey: "contact",
      header: "Contact",
      cell: ({ row }) => (
        <span className="text-sm text-muted-foreground">
          {row.original.contact || "—"}
        </span>
      ),
    },
    {
      accessorKey: "message",
      header: "Message",
      cell: ({ row }) => (
        <p
          className="text-sm text-foreground max-w-[420px] whitespace-pre-wrap break-words"
          title={row.original.message}
        >
          {row.original.message}
        </p>
      ),
    },
    {
      accessorKey: "readAt",
      header: "Status",
      cell: ({ row }) => (
        <span
          className={`text-xs font-mono uppercase tracking-wider ${
            row.original.readAt ? "text-muted-foreground" : "text-emerald-400"
          }`}
        >
          {row.original.readAt ? "read" : "new"}
        </span>
      ),
    },
    {
      id: "actions",
      header: () => <span className="sr-only">Actions</span>,
      cell: ({ row }) => (
        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            title={row.original.readAt ? "Mark as unread" : "Mark as read"}
            onClick={() => toggleRead(row.original)}
          >
            <Check className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            title="Delete"
            onClick={() => remove(row.original)}
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </Button>
        </div>
      ),
      enableSorting: false,
      enableHiding: false,
    },
  ];

  const unread = items.filter((m) => !m.readAt).length;

  return (
    <>
      <Head>
        <title>Messages · Portfolio Admin</title>
      </Head>
      <AdminLayout title="Messages">
        <p className="text-sm text-muted-foreground mb-4">
          {items.length} message{items.length === 1 ? "" : "s"} · {unread} unread ·
          sent from the portfolio contact form
        </p>
        <DataTable
          columns={columns}
          data={items}
          searchKey="email"
          searchPlaceholder="Filter by email..."
          emptyState="No messages yet. They land here when someone uses the contact form."
        />
      </AdminLayout>
    </>
  );
}

import { db } from "@/db";
import { contactMessage } from "@/db/schema";
import { desc, eq } from "drizzle-orm";
import type { NextApiRequest, NextApiResponse } from "next";
import { getAdminSession, isAdminEmail } from "@/lib/admin-session";

// The contact inbox: list, mark as read and delete the messages the public
// form stored. Admin session required, like every other /api/admin route.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  const sessionUser = await getAdminSession(req.headers.cookie);
  if (!isAdminEmail(sessionUser?.email)) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  try {
    if (req.method === "GET") {
      const rows = await db
        .select()
        .from(contactMessage)
        .orderBy(desc(contactMessage.createdAt));
      res.status(200).json(rows);
      return;
    }

    if (req.method === "PATCH") {
      const body = req.body as { id?: unknown; read?: unknown };
      if (typeof body.id !== "string") {
        res.status(400).json({ error: "id required" });
        return;
      }
      const read = body.read === false ? null : new Date();
      const updated = await db
        .update(contactMessage)
        .set({ readAt: read })
        .where(eq(contactMessage.id, body.id))
        .returning();
      res.status(200).json(updated[0] ?? null);
      return;
    }

    if (req.method === "DELETE") {
      const body = req.body as { id?: unknown };
      if (typeof body.id !== "string") {
        res.status(400).json({ error: "id required" });
        return;
      }
      await db
        .delete(contactMessage)
        .where(eq(contactMessage.id, body.id));
      res.status(200).json({ ok: true });
      return;
    }

    res.status(405).json({ error: "Method not allowed" });
  } catch (e) {
    res.status(500).json({
      error: e instanceof Error ? e.message : "Unknown error",
    });
  }
}

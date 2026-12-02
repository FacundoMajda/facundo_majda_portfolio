import type { NextApiRequest, NextApiResponse } from "next";
import { buildLlmsFull } from "@/lib/llms";

// Serves /llms-full.txt (see next.config rewrites). Generated from the
// database, so it always matches what the portfolio actually shows.
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse,
) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    res.status(405).send("Method not allowed.\n");
    return;
  }

  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader(
    "Cache-Control",
    "public, s-maxage=3600, stale-while-revalidate=86400",
  );
  res.status(200).send(await buildLlmsFull());
}

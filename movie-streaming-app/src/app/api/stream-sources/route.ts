import { NextRequest, NextResponse } from "next/server";
import { getEmbedUrl, EmbedServer } from "@/lib/embedSources";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const server = searchParams.get("server") as EmbedServer;
  const type = searchParams.get("type") as "movie" | "tv";
  const id = searchParams.get("id");
  const season = Number(searchParams.get("season") ?? "1");
  const episode = Number(searchParams.get("episode") ?? "1");

  if (!server || !type || !id) {
    return NextResponse.json({ error: "Missing parameters" }, { status: 400 });
  }

  const url = getEmbedUrl(server, type, id, season, episode);
  return NextResponse.json({ url });
}

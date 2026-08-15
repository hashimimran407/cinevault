import { NextRequest, NextResponse } from "next/server";
import https from "https";
import dns from "dns";

const TMDB_BASE = "https://api.themoviedb.org/3";
const API_KEY = process.env.NEXT_PUBLIC_TMDB_API_KEY || "fb45953dd5ad8136ae4b192a94c84a40";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch {
  // Ignored
}

const httpsAgent = new https.Agent({
  keepAlive: true,
  lookup: (hostname, options, callback) => {
    const cb = typeof options === "function" ? options : callback;
    const isAll = typeof options === "object" && (options as any)?.all;

    dns.resolve4(hostname, (err, addresses) => {
      if (err || !addresses || !addresses.length) {
        return dns.lookup(hostname, options as any, callback as any);
      }
      if (isAll) {
        cb(null, addresses.map((a) => ({ address: a, family: 4 })) as any);
      } else {
        cb(null, addresses[0] as any, 4 as any);
      }
    });
  },
});

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const path = searchParams.get("path");

  if (!path) {
    return NextResponse.json({ error: "Missing path" }, { status: 400 });
  }

  const url = new URL(`${TMDB_BASE}${path}`);
  url.searchParams.set("api_key", API_KEY);

  searchParams.forEach((value, key) => {
    if (key !== "path" && key !== "api_key") {
      url.searchParams.set(key, value);
    }
  });

  return new Promise<NextResponse>((resolve) => {
    const req = https.get(
      url.toString(),
      {
        agent: httpsAgent,
        headers: {
          Accept: "application/json",
          "User-Agent": "CineVault/1.0",
        },
      },
      (res) => {
        let data = "";
        res.on("data", (chunk) => (data += chunk));
        res.on("end", () => {
          try {
            const json = JSON.parse(data);
            resolve(NextResponse.json(json, { status: res.statusCode || 200 }));
          } catch {
            resolve(NextResponse.json({ error: "Invalid JSON from TMDB" }, { status: 502 }));
          }
        });
      }
    );
    req.on("error", (err) => {
      resolve(NextResponse.json({ error: err.message }, { status: 502 }));
    });
  });
}

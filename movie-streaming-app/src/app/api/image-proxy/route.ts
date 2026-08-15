import { NextRequest, NextResponse } from "next/server";
import https from "https";
import dns from "dns";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1", "8.8.4.4"]);
} catch {
  // Ignored
}

// In-Memory Fast Image Buffer Cache (Max 200 items in memory)
const imageCache = new Map<string, { buffer: Buffer; contentType: string; time: number }>();
const MAX_CACHE_ITEMS = 250;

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
    return new NextResponse("Missing path", { status: 400 });
  }

  // Ensure path starts with /t/p/
  const cleanPath = path.startsWith("/") ? path : `/${path}`;

  // Instant In-Memory Cache Hit (< 1ms)
  const cached = imageCache.get(cleanPath);
  if (cached) {
    return new NextResponse(cached.buffer as any, {
      status: 200,
      headers: {
        "Content-Type": cached.contentType,
        "Cache-Control": "public, max-age=31536000, immutable",
        "Access-Control-Allow-Origin": "*",
      },
    });
  }

  const targetUrl = `https://image.tmdb.org${cleanPath}`;

  return new Promise<NextResponse>((resolve) => {
    const req = https.get(
      targetUrl,
      {
        agent: httpsAgent,
        headers: {
          "User-Agent": "CineVault/1.0",
          Accept: "image/avif,image/webp,image/apng,image/*,*/*;q=0.8",
        },
      },
      (res) => {
        if (res.statusCode && res.statusCode >= 400) {
          return resolve(new NextResponse("Image not found", { status: res.statusCode }));
        }

        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        res.on("end", () => {
          const buffer = Buffer.concat(chunks);
          const contentType = res.headers["content-type"] || "image/jpeg";

          // Save to memory cache
          if (imageCache.size >= MAX_CACHE_ITEMS) {
            const firstKey = imageCache.keys().next().value;
            if (firstKey) imageCache.delete(firstKey);
          }
          imageCache.set(cleanPath, { buffer, contentType, time: Date.now() });

          resolve(
            new NextResponse(buffer as any, {
              status: 200,
              headers: {
                "Content-Type": contentType,
                "Cache-Control": "public, max-age=31536000, immutable",
                "Access-Control-Allow-Origin": "*",
              },
            })
          );
        });
      }
    );

    req.on("error", (err) => {
      resolve(new NextResponse(`Proxy error: ${err.message}`, { status: 502 }));
    });

    req.setTimeout(8000, () => {
      req.destroy();
      resolve(new NextResponse("Image request timed out", { status: 504 }));
    });
  });
}

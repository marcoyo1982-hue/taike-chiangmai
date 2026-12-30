import { readFile } from "fs/promises";
import path from "path";

// 樣品間影片：base64 存於 data/video-base64，執行時讀取（避免大字串拖垮建置）
let cached: Buffer | null = null;
async function bytes(): Promise<Buffer> {
  if (!cached) {
    const b64 = await readFile(
      path.join(process.cwd(), "data/video-base64/astra-wellnest-mahidol-video1.txt"),
      "utf8"
    );
    cached = Buffer.from(b64.trim(), "base64");
  }
  return cached;
}

export async function GET(request: Request) {
  const data = await bytes();
  const range = request.headers.get("range");
  const headers: Record<string, string> = {
    "Content-Type": "video/mp4",
    "Accept-Ranges": "bytes",
    "Cache-Control": "public, max-age=31536000, immutable",
  };
  if (range) {
    const m = /bytes=(\d*)-(\d*)/.exec(range);
    if (m) {
      const start = m[1] ? parseInt(m[1], 10) : 0;
      const end = m[2] ? Math.min(parseInt(m[2], 10), data.length - 1) : data.length - 1;
      if (start <= end && start < data.length) {
        const slice = data.subarray(start, end + 1);
        return new Response(new Uint8Array(slice), {
          status: 206,
          headers: {
            ...headers,
            "Content-Range": `bytes ${start}-${end}/${data.length}`,
            "Content-Length": String(slice.length),
          },
        });
      }
    }
  }
  return new Response(new Uint8Array(data), {
    headers: { ...headers, "Content-Length": String(data.length) },
  });
}

import { createExplorePhotoPostHandler } from "@/lib/explore-route-handler";

// Enforce Node.js serverless runtime & Vercel Hobby maximum duration ceiling
export const runtime = "nodejs";
export const maxDuration = 60;

export const POST = createExplorePhotoPostHandler();

export async function GET() {
  return new Response(
    JSON.stringify({
      error: "Method Not Allowed. Use POST for photograph exploration.",
      code: "INVALID_REQUEST",
    }),
    {
      status: 405,
      headers: {
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "no-store, max-age=0",
        Allow: "POST",
      },
    }
  );
}

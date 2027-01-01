import { strike } from "@/lib/sparks";

// Asked afresh each time, rather than once when the site's built
export const dynamic = "force-dynamic";

/** The example: something the page asks the server for. */
export function GET() {
  return Response.json(strike(Math.random()), { headers: { "Cache-Control": "no-store" } });
}

import { FAQS, STEPS } from "@/data/studio";
import { llmsText } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  return new Response(llmsText(FAQS, STEPS), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

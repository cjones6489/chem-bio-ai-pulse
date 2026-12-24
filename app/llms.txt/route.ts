import { databaseErrorResponse, textResponse, optionsResponse, requestOrigin } from "@/lib/http";
import { buildLlmsTxt } from "@/lib/llms";
import { getPulses } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const pulses = await getPulses();
    return textResponse(buildLlmsTxt(requestOrigin(request), pulses), "text/plain; charset=utf-8");
  } catch {
    return databaseErrorResponse("text");
  }
}

export async function OPTIONS() {
  return optionsResponse();
}

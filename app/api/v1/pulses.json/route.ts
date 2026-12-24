import {
  API_VERSION,
  databaseErrorResponse,
  generatedAt,
  jsonResponse,
  optionsResponse,
  requestOrigin,
} from "@/lib/http";
import { getPulses } from "@/lib/queries";
import { toApiPulse } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  try {
    const origin = requestOrigin(request);
    const pulses = (await getPulses()).map((pulse) => toApiPulse(pulse, origin));

    return jsonResponse({
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      count: pulses.length,
      pulses,
    });
  } catch {
    return databaseErrorResponse();
  }
}

export async function OPTIONS() {
  return optionsResponse();
}

import { API_VERSION, generatedAt, jsonResponse, optionsResponse } from "@/lib/http";
import { getClusters } from "@/lib/queries";
import { toApiCluster } from "@/lib/serialize";

export const dynamic = "force-dynamic";

export async function GET() {
  const clusters = (await getClusters()).map(toApiCluster);

  return jsonResponse({
    apiVersion: API_VERSION,
    generatedAt: generatedAt(),
    count: clusters.length,
    clusters,
  });
}

export async function OPTIONS() {
  return optionsResponse();
}

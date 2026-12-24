export const API_VERSION = "1.0";

export const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export const cacheHeaders = {
  "Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
  "CDN-Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
  "Vercel-CDN-Cache-Control": "public, s-maxage=60, stale-while-revalidate=300",
};

const noStoreHeaders = {
  "Cache-Control": "no-store",
  "CDN-Cache-Control": "no-store",
  "Vercel-CDN-Cache-Control": "no-store",
};

function headersForStatus(status: number) {
  return status >= 400 ? noStoreHeaders : cacheHeaders;
}

export function databaseErrorResponse(kind: "json" | "text" = "json"): Response {
  if (kind === "text") {
    return textResponse("Database query failed.", "text/plain; charset=utf-8", 503);
  }

  return jsonResponse(
    {
      apiVersion: API_VERSION,
      generatedAt: generatedAt(),
      error: "Database query failed",
    },
    503,
  );
}

export function jsonResponse(body: unknown, status = 200): Response {
  return Response.json(body, {
    status,
    headers: {
      ...corsHeaders,
      ...headersForStatus(status),
    },
  });
}

export function textResponse(body: string, contentType: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      ...corsHeaders,
      ...headersForStatus(status),
      "Content-Type": contentType,
    },
  });
}

export function optionsResponse(): Response {
  return new Response(null, {
    status: 204,
    headers: {
      ...corsHeaders,
      ...cacheHeaders,
    },
  });
}

export function generatedAt(): string {
  return new Date().toISOString();
}

export function requestOrigin(request: Request): string {
  const url = new URL(request.url);
  return `${url.protocol}//${url.host}`;
}

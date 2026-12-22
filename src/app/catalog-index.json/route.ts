import { buildCatalogIndex } from "@/lib/catalogIndex";

/**
 * Static, build-time catalog index used on the client by search, the wishlist
 * and cart reconciliation. Not a page: it is excluded from the sitemap.
 */
export const dynamic = "force-static";

export async function GET() {
  return Response.json(await buildCatalogIndex());
}

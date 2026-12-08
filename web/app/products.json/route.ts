import { products, SUBSCRIBE_DISCOUNT } from "@/lib/products";

// The HUDDLE Family app reads the catalog from here, so products are only defined once.
export function GET() {
  return Response.json({ subscribeDiscount: SUBSCRIBE_DISCOUNT, products }, { headers: { "Access-Control-Allow-Origin": "*" } });
}

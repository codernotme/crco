import { ConvexClient } from "convex/browser";

const convexUrl = process.env.NEXT_PUBLIC_CONVEX_URL!;

if (!convexUrl) {
  throw new Error(
    "Missing NEXT_PUBLIC_CONVEX_URL. Add it to your .env.local file. " +
    "Run `npx convex dev` to create a project and get this URL."
  );
}

export const convex = new ConvexClient(convexUrl);

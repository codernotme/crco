import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

// ─── Get global protocol stats ────────────────────────────────────────────────
export const getProtocolStats = query({
  args: {},
  handler: async (ctx) => {
    return ctx.db
      .query("protocolStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .first();
  },
});

// ─── Get daily volume history (last N days) ───────────────────────────────────
export const getDailyVolume = query({
  args: { days: v.optional(v.number()) },
  handler: async (ctx, { days = 14 }) => {
    const records = await ctx.db.query("dailyVolume").order("desc").take(days);
    return records.reverse(); // oldest first for charts
  },
});

// ─── Admin: update protocol status ───────────────────────────────────────────
export const updateProtocolStatus = mutation({
  args: {
    adminWallet: v.string(),
    protocolStatus: v.union(
      v.literal("operational"),
      v.literal("degraded"),
      v.literal("maintenance"),
    ),
  },
  handler: async (ctx, { adminWallet, protocolStatus }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", adminWallet.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") throw new Error("Unauthorized");

    const stats = await ctx.db
      .query("protocolStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .first();

    if (stats) {
      await ctx.db.patch(stats._id, { protocolStatus, lastUpdatedAt: Date.now() });
    }

    await ctx.db.insert("adminLogs", {
      adminUserId: admin._id,
      adminWallet: adminWallet.toLowerCase(),
      action: "update_protocol_status",
      details: `Set to ${protocolStatus}`,
      timestamp: Date.now(),
    });
  },
});

// ─── Admin: get audit logs ────────────────────────────────────────────────────
export const getAdminLogs = query({
  args: {
    adminWallet: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, { adminWallet, limit = 50 }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", adminWallet.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") throw new Error("Unauthorized");

    return ctx.db
      .query("adminLogs")
      .withIndex("by_time", (q) => q.gte("timestamp", 0))
      .order("desc")
      .take(limit);
  },
});

// ─── Subscribe to newsletter ──────────────────────────────────────────────────
export const subscribeNewsletter = mutation({
  args: {
    email: v.string(),
    walletAddress: v.optional(v.string()),
  },
  handler: async (ctx, { email, walletAddress }) => {
    const existing = await ctx.db
      .query("newsletters")
      .withIndex("by_email", (q) => q.eq("email", email.toLowerCase()))
      .first();

    if (existing) {
      if (!existing.active) {
        await ctx.db.patch(existing._id, {
          active: true,
          subscribedAt: Date.now(),
        });
      }
      return { alreadySubscribed: true };
    }

    await ctx.db.insert("newsletters", {
      email: email.toLowerCase(),
      subscribedAt: Date.now(),
      walletAddress: walletAddress?.toLowerCase(),
      active: true,
    });
    return { alreadySubscribed: false };
  },
});

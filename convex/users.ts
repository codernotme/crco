import { query, mutation } from "./_generated/server";
import { v } from "convex/values";
import { getAuthUserId } from "@convex-dev/auth/server";

// ─── Upsert user when wallet connects ────────────────────────────────────────
export const upsertUser = mutation({
  args: {
    walletAddress: v.string(),
  },
  handler: async (ctx, { walletAddress }) => {
    const wallet = walletAddress.toLowerCase();
    const now = Date.now();

    const existing = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) => q.eq("walletAddress", wallet))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, { lastSeenAt: now });
      return existing._id;
    }

    const userId = await ctx.db.insert("users", {
      walletAddress: wallet,
      role: "user",
      createdAt: now,
      lastSeenAt: now,
      totalTransactions: 0,
      totalVolumeBridged: "0",
    });

    // Also ensure the global protocol stats exist
    const stats = await ctx.db
      .query("protocolStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .first();

    if (stats) {
      await ctx.db.patch(stats._id, {
        totalUniqueUsers: stats.totalUniqueUsers + 1,
        lastUpdatedAt: now,
      });
    } else {
      await ctx.db.insert("protocolStats", {
        key: "global",
        totalTransactions: 0,
        completedTransactions: 0,
        failedTransactions: 0,
        pendingTransactions: 0,
        totalVolumeBridged: "0",
        totalUniqueUsers: 1,
        amoyToSepoliaCount: 0,
        sepoliaToAmoyCount: 0,
        lastUpdatedAt: now,
        protocolStatus: "operational",
        uptimePercent: 99.9,
      });
    }

    return userId;
  },
});

// ─── Get user by wallet address ───────────────────────────────────────────────
export const getUserByWallet = query({
  args: { walletAddress: v.string() },
  handler: async (ctx, { walletAddress }) => {
    return ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", walletAddress.toLowerCase()),
      )
      .first();
  },
});

// ─── Get current authenticated user ──────────────────────────────────────────
export const getMe = query({
  args: {},
  handler: async (ctx) => {
    const userId = await getAuthUserId(ctx);
    if (!userId) return null;
    return ctx.db.get(userId);
  },
});

// ─── Admin: list all users ────────────────────────────────────────────────────
export const listAllUsers = query({
  args: {
    walletAddress: v.string(), // admin's wallet for role check
    limit: v.optional(v.number()),
    cursor: v.optional(v.string()),
  },
  handler: async (ctx, { walletAddress, limit = 50 }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", walletAddress.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") {
      throw new Error("Unauthorized: admin access required");
    }

    const users = await ctx.db.query("users").order("desc").take(limit);
    return users;
  },
});

// ─── Admin: update user role ──────────────────────────────────────────────────
export const updateUserRole = mutation({
  args: {
    adminWallet: v.string(),
    targetUserId: v.id("users"),
    newRole: v.union(v.literal("user"), v.literal("admin")),
  },
  handler: async (ctx, { adminWallet, targetUserId, newRole }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", adminWallet.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") {
      throw new Error("Unauthorized");
    }

    await ctx.db.patch(targetUserId, { role: newRole });

    // Audit log
    await ctx.db.insert("adminLogs", {
      adminUserId: admin._id,
      adminWallet: adminWallet.toLowerCase(),
      action: "update_role",
      targetId: targetUserId,
      details: `Set role to ${newRole}`,
      timestamp: Date.now(),
    });
  },
});

// ─── Admin: seed first admin (only works when there are 0 admins) ─────────────
export const seedAdmin = mutation({
  args: { walletAddress: v.string() },
  handler: async (ctx, { walletAddress }) => {
    const existingAdmins = await ctx.db
      .query("users")
      .withIndex("by_role", (q) => q.eq("role", "admin"))
      .first();

    if (existingAdmins) {
      throw new Error("Admin already exists. Use updateUserRole instead.");
    }

    const user = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", walletAddress.toLowerCase()),
      )
      .first();

    if (!user) throw new Error("User not found. Connect wallet first.");

    await ctx.db.patch(user._id, { role: "admin" });
    return { success: true };
  },
});

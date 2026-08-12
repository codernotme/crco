import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

const TX_STATUS = v.union(
  v.literal("pending"),
  v.literal("approving"),
  v.literal("locking"),
  v.literal("locked"),
  v.literal("awaiting-oracle"),
  v.literal("minting"),
  v.literal("completed"),
  v.literal("failed"),
);

// ─── Record a new bridge transaction ─────────────────────────────────────────
export const recordTransaction = mutation({
  args: {
    walletAddress: v.string(),
    sourceChainId: v.number(),
    destChainId: v.number(),
    tokenSymbol: v.string(),
    tokenAddress: v.string(),
    amount: v.string(),
    amountFormatted: v.string(),
    approveTxHash: v.optional(v.string()),
    lockTxHash: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const wallet = args.walletAddress.toLowerCase();
    const now = Date.now();

    // Get associated user
    const user = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) => q.eq("walletAddress", wallet))
      .first();

    const txId = await ctx.db.insert("bridgeTransactions", {
      userId: user?._id,
      walletAddress: wallet,
      sourceChainId: args.sourceChainId,
      destChainId: args.destChainId,
      tokenSymbol: args.tokenSymbol,
      tokenAddress: args.tokenAddress.toLowerCase(),
      amount: args.amount,
      amountFormatted: args.amountFormatted,
      status: "pending",
      approveTxHash: args.approveTxHash,
      lockTxHash: args.lockTxHash,
      createdAt: now,
      updatedAt: now,
    });

    // Update user aggregate
    if (user) {
      await ctx.db.patch(user._id, {
        totalTransactions: user.totalTransactions + 1,
        lastSeenAt: now,
      });
    }

    // Update global stats
    const stats = await ctx.db
      .query("protocolStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .first();

    if (stats) {
      const isAmoyToSepolia = args.sourceChainId === 80002;
      await ctx.db.patch(stats._id, {
        totalTransactions: stats.totalTransactions + 1,
        pendingTransactions: stats.pendingTransactions + 1,
        amoyToSepoliaCount: isAmoyToSepolia
          ? stats.amoyToSepoliaCount + 1
          : stats.amoyToSepoliaCount,
        sepoliaToAmoyCount: !isAmoyToSepolia
          ? stats.sepoliaToAmoyCount + 1
          : stats.sepoliaToAmoyCount,
        lastUpdatedAt: now,
      });
    }

    // Update daily volume snapshot
    const dateStr = new Date(now).toISOString().slice(0, 10);
    const daily = await ctx.db
      .query("dailyVolume")
      .withIndex("by_date", (q) => q.eq("date", dateStr))
      .first();

    if (daily) {
      await ctx.db.patch(daily._id, {
        txCount: daily.txCount + 1,
        uniqueUsers: daily.uniqueUsers, // will be updated on completion
      });
    } else {
      await ctx.db.insert("dailyVolume", {
        date: dateStr,
        volumeWei: "0",
        txCount: 1,
        uniqueUsers: 1,
      });
    }

    return txId;
  },
});

// ─── Update transaction status ────────────────────────────────────────────────
export const updateTransactionStatus = mutation({
  args: {
    txId: v.id("bridgeTransactions"),
    status: TX_STATUS,
    mintTxHash: v.optional(v.string()),
    lockBlockNumber: v.optional(v.number()),
    mintBlockNumber: v.optional(v.number()),
    confirmations: v.optional(v.number()),
    gasUsed: v.optional(v.string()),
    gasPrice: v.optional(v.string()),
    errorMessage: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { txId, status, ...rest } = args;
    const now = Date.now();

    const tx = await ctx.db.get(txId);
    if (!tx) throw new Error("Transaction not found");

    const patch: Record<string, unknown> = { status, updatedAt: now, ...rest };
    if (status === "completed") {
      patch.completedAt = now;
    }

    await ctx.db.patch(txId, patch);

    // Update global stats on terminal states
    const stats = await ctx.db
      .query("protocolStats")
      .withIndex("by_key", (q) => q.eq("key", "global"))
      .first();

    if (stats) {
      if (status === "completed") {
        const bigVolume =
          BigInt(stats.totalVolumeBridged || "0") + BigInt(tx.amount || "0");
        await ctx.db.patch(stats._id, {
          completedTransactions: stats.completedTransactions + 1,
          pendingTransactions: Math.max(0, stats.pendingTransactions - 1),
          totalVolumeBridged: bigVolume.toString(),
          lastUpdatedAt: now,
        });

        // Update daily volume
        const dateStr = new Date(now).toISOString().slice(0, 10);
        const daily = await ctx.db
          .query("dailyVolume")
          .withIndex("by_date", (q) => q.eq("date", dateStr))
          .first();
        if (daily) {
          const bigDailyVol =
            BigInt(daily.volumeWei || "0") + BigInt(tx.amount || "0");
          await ctx.db.patch(daily._id, { volumeWei: bigDailyVol.toString() });
        }

        // Update user total volume
        if (tx.userId) {
          const user = await ctx.db.get(tx.userId);
          if (user) {
            const bigUserVol =
              BigInt(user.totalVolumeBridged || "0") + BigInt(tx.amount || "0");
            await ctx.db.patch(tx.userId, {
              totalVolumeBridged: bigUserVol.toString(),
            });
          }
        }
      } else if (status === "failed") {
        await ctx.db.patch(stats._id, {
          failedTransactions: stats.failedTransactions + 1,
          pendingTransactions: Math.max(0, stats.pendingTransactions - 1),
          lastUpdatedAt: now,
        });
      }
    }
  },
});

// ─── Get transactions for a user ──────────────────────────────────────────────
export const getUserTransactions = query({
  args: {
    walletAddress: v.string(),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, { walletAddress, limit = 20 }) => {
    return ctx.db
      .query("bridgeTransactions")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", walletAddress.toLowerCase()),
      )
      .order("desc")
      .take(limit);
  },
});

// ─── Admin: get all transactions ──────────────────────────────────────────────
export const getAllTransactions = query({
  args: {
    adminWallet: v.string(),
    limit: v.optional(v.number()),
    statusFilter: v.optional(TX_STATUS),
  },
  handler: async (ctx, { adminWallet, limit = 100, statusFilter }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", adminWallet.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") {
      throw new Error("Unauthorized");
    }

    if (statusFilter) {
      return ctx.db
        .query("bridgeTransactions")
        .withIndex("by_status", (q) => q.eq("status", statusFilter))
        .order("desc")
        .take(limit);
    }

    return ctx.db.query("bridgeTransactions").order("desc").take(limit);
  },
});

// ─── Admin: override transaction status ──────────────────────────────────────
export const adminOverrideStatus = mutation({
  args: {
    adminWallet: v.string(),
    txId: v.id("bridgeTransactions"),
    status: TX_STATUS,
    adminNote: v.optional(v.string()),
  },
  handler: async (ctx, { adminWallet, txId, status, adminNote }) => {
    const admin = await ctx.db
      .query("users")
      .withIndex("by_wallet", (q) =>
        q.eq("walletAddress", adminWallet.toLowerCase()),
      )
      .first();

    if (!admin || admin.role !== "admin") {
      throw new Error("Unauthorized");
    }

    await ctx.db.patch(txId, { status, adminNote, updatedAt: Date.now() });

    await ctx.db.insert("adminLogs", {
      adminUserId: admin._id,
      adminWallet: adminWallet.toLowerCase(),
      action: "override_tx_status",
      targetId: txId,
      details: `Changed to ${status}. Note: ${adminNote ?? "—"}`,
      timestamp: Date.now(),
    });
  },
});

import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";
import { authTables } from "@convex-dev/auth/server";

export default defineSchema({
  ...authTables,

  // ─── Users ───────────────────────────────────────────────────────────────
  users: defineTable({
    // Auth fields (linked to authTables)
    name: v.optional(v.string()),
    image: v.optional(v.string()),
    email: v.optional(v.string()),
    emailVerificationTime: v.optional(v.number()),
    phone: v.optional(v.string()),
    phoneVerificationTime: v.optional(v.number()),
    isAnonymous: v.optional(v.boolean()),

    // Web3 identity
    walletAddress: v.optional(v.string()),  // lowercase hex address

    // Role & metadata
    role: v.union(v.literal("user"), v.literal("admin")),
    createdAt: v.number(),         // Unix ms
    lastSeenAt: v.number(),        // Unix ms
    totalTransactions: v.number(),
    totalVolumeBridged: v.string(), // stored as string to avoid float issues (wei)
  })
    .index("by_wallet", ["walletAddress"])
    .index("by_role", ["role"]),

  // ─── Bridge Transactions ─────────────────────────────────────────────────
  bridgeTransactions: defineTable({
    // Identity
    userId: v.optional(v.id("users")),
    walletAddress: v.string(),       // lowercase hex

    // Bridge params
    sourceChainId: v.number(),
    destChainId: v.number(),
    tokenSymbol: v.string(),
    tokenAddress: v.string(),        // on source chain
    amount: v.string(),              // in wei (string to avoid precision loss)
    amountFormatted: v.string(),     // human-readable e.g. "1.5"

    // Status
    status: v.union(
      v.literal("pending"),
      v.literal("approving"),
      v.literal("locking"),
      v.literal("locked"),
      v.literal("awaiting-oracle"),
      v.literal("minting"),
      v.literal("completed"),
      v.literal("failed"),
    ),

    // Transaction hashes
    approveTxHash: v.optional(v.string()),
    lockTxHash: v.optional(v.string()),
    mintTxHash: v.optional(v.string()),

    // Block data
    lockBlockNumber: v.optional(v.number()),
    mintBlockNumber: v.optional(v.number()),
    confirmations: v.optional(v.number()),

    // Timestamps
    createdAt: v.number(),
    updatedAt: v.number(),
    completedAt: v.optional(v.number()),

    // Gas info
    gasUsed: v.optional(v.string()),
    gasPrice: v.optional(v.string()),

    // Error info
    errorMessage: v.optional(v.string()),

    // Admin notes
    adminNote: v.optional(v.string()),
  })
    .index("by_wallet", ["walletAddress"])
    .index("by_user", ["userId"])
    .index("by_status", ["status"])
    .index("by_created", ["createdAt"])
    .index("by_wallet_and_status", ["walletAddress", "status"]),

  // ─── Protocol Stats (single aggregate document, updated reactively) ──────
  protocolStats: defineTable({
    key: v.literal("global"),         // only one row; keyed so it's findable
    totalTransactions: v.number(),
    completedTransactions: v.number(),
    failedTransactions: v.number(),
    pendingTransactions: v.number(),
    totalVolumeBridged: v.string(),   // wei string
    totalUniqueUsers: v.number(),
    amoyToSepoliaCount: v.number(),
    sepoliaToAmoyCount: v.number(),
    lastUpdatedAt: v.number(),
    protocolStatus: v.union(
      v.literal("operational"),
      v.literal("degraded"),
      v.literal("maintenance"),
    ),
    uptimePercent: v.number(),
  }).index("by_key", ["key"]),

  // ─── Daily Volume Snapshots ───────────────────────────────────────────────
  dailyVolume: defineTable({
    date: v.string(),              // "YYYY-MM-DD"
    volumeWei: v.string(),
    txCount: v.number(),
    uniqueUsers: v.number(),
  }).index("by_date", ["date"]),

  // ─── Admin Audit Logs ─────────────────────────────────────────────────────
  adminLogs: defineTable({
    adminUserId: v.id("users"),
    adminWallet: v.string(),
    action: v.string(),           // e.g. "update_role", "pause_protocol"
    targetId: v.optional(v.string()),
    details: v.optional(v.string()),
    timestamp: v.number(),
  })
    .index("by_admin", ["adminUserId"])
    .index("by_time", ["timestamp"]),

  // ─── Newsletter Subscriptions ─────────────────────────────────────────────
  newsletters: defineTable({
    email: v.string(),
    subscribedAt: v.number(),
    walletAddress: v.optional(v.string()),
    active: v.boolean(),
  })
    .index("by_email", ["email"])
    .index("by_active", ["active"]),
});

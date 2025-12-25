import { int, json, longtext, mysqlEnum, mysqlTable, text, timestamp, varchar } from "drizzle-orm/mysql-core";

/**
 * Core user table backing auth flow.
 * Extend this file with additional tables as your product grows.
 * Columns use camelCase to match both database fields and generated types.
 */
export const users = mysqlTable("users", {
  /**
   * Surrogate primary key. Auto-incremented numeric value managed by the database.
   * Use this for relations between tables.
   */
  id: int("id").autoincrement().primaryKey(),
  /** Manus OAuth identifier (openId) returned from the OAuth callback. Unique per user. */
  openId: varchar("openId", { length: 64 }).notNull().unique(),
  name: text("name"),
  email: varchar("email", { length: 320 }),
  loginMethod: varchar("loginMethod", { length: 64 }),
  role: mysqlEnum("role", ["user", "admin"]).default("user").notNull(),
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
  lastSignedIn: timestamp("lastSignedIn").defaultNow().notNull(),
});

export type User = typeof users.$inferSelect;
export type InsertUser = typeof users.$inferInsert;

/**
 * 博主分析记录表
 * 存储用户搜索的博主及其分析结果
 */
export const influencerAnalysis = mysqlTable("influencer_analysis", {
  id: int("id").autoincrement().primaryKey(),
  
  // 博主基本信息
  nickname: varchar("nickname", { length: 255 }).notNull(), // 博主昵称
  platforms: json("platforms").$type<{
    douyin?: { followers: number; url: string };
    xiaohongshu?: { followers: number; url: string };
    bilibili?: { followers: number; url: string };
    youtube?: { followers: number; url: string };
  }>(), // 多平台账号信息
  
  // 分析数据
  totalFollowers: int("totalFollowers"), // 全网粉丝总数
  totalViews: int("totalViews"), // 全网播放总数
  contentThemes: json("contentThemes").$type<Array<{ name: string; percentage: number }>>(), // 内容主题分布
  interactionData: json("interactionData").$type<Array<{ platform: string; percentage: number }>>(), // 互动数据
  
  // AI分析结果
  contentAnalysis: longtext("contentAnalysis"), // 内容策略分析（Markdown格式）
  businessModel: longtext("businessModel"), // 商业模式拆解（Markdown格式）
  keyInsights: json("keyInsights").$type<string[]>(), // 关键洞察
  
  // 状态字段
  status: mysqlEnum("status", ["pending", "analyzing", "completed", "failed"]).default("pending").notNull(),
  errorMessage: text("errorMessage"), // 分析失败时的错误信息
  
  // 元数据
  userId: int("userId").notNull(), // 搜索用户ID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
  updatedAt: timestamp("updatedAt").defaultNow().onUpdateNow().notNull(),
});

export type InfluencerAnalysis = typeof influencerAnalysis.$inferSelect;
export type InsertInfluencerAnalysis = typeof influencerAnalysis.$inferInsert;

/**
 * 搜索历史表
 * 记录用户的搜索历史
 */
export const searchHistory = mysqlTable("search_history", {
  id: int("id").autoincrement().primaryKey(),
  userId: int("userId").notNull(),
  nickname: varchar("nickname", { length: 255 }).notNull(),
  analysisId: int("analysisId"), // 关联的分析记录ID
  createdAt: timestamp("createdAt").defaultNow().notNull(),
});

export type SearchHistory = typeof searchHistory.$inferSelect;
export type InsertSearchHistory = typeof searchHistory.$inferInsert;
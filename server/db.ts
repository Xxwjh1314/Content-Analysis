import { eq, and } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, users, influencerAnalysis, searchHistory } from "../drizzle/schema";
import { ENV } from './_core/env';

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

// ============ Influencer Analysis Queries ============

export async function createInfluencerAnalysis(data: typeof influencerAnalysis.$inferInsert) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  const result = await db.insert(influencerAnalysis).values(data);
  return result;
}

export async function getInfluencerAnalysisByNickname(nickname: string, userId: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(influencerAnalysis)
    .where(and(eq(influencerAnalysis.nickname, nickname), eq(influencerAnalysis.userId, userId)))
    .orderBy((col) => col.createdAt)
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function getInfluencerAnalysisById(id: number) {
  const db = await getDb();
  if (!db) return undefined;
  
  const result = await db
    .select()
    .from(influencerAnalysis)
    .where(eq(influencerAnalysis.id, id))
    .limit(1);
  
  return result.length > 0 ? result[0] : undefined;
}

export async function updateInfluencerAnalysis(id: number, data: Partial<typeof influencerAnalysis.$inferInsert>) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db
    .update(influencerAnalysis)
    .set(data)
    .where(eq(influencerAnalysis.id, id));
}

export async function getUserAnalysisHistory(userId: number, limit = 20) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select()
    .from(influencerAnalysis)
    .where(eq(influencerAnalysis.userId, userId))
    .orderBy((col) => col.createdAt)
    .limit(limit);
  
  return result;
}

// ============ Search History Queries ============

export async function addSearchHistory(userId: number, nickname: string, analysisId?: number) {
  const db = await getDb();
  if (!db) throw new Error("Database not available");
  
  await db.insert(searchHistory).values({
    userId,
    nickname,
    analysisId,
  });
}

export async function getUserSearchHistory(userId: number, limit = 50) {
  const db = await getDb();
  if (!db) return [];
  
  const result = await db
    .select()
    .from(searchHistory)
    .where(eq(searchHistory.userId, userId))
    .orderBy((col) => col.createdAt)
    .limit(limit);
  
  return result;
}

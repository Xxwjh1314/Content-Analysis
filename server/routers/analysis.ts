import { z } from "zod";
import { protectedProcedure, publicProcedure, router } from "../_core/trpc";
import {
  createInfluencerAnalysis,
  getInfluencerAnalysisByNickname,
  getInfluencerAnalysisById,
  getUserAnalysisHistory,
  addSearchHistory,
  getUserSearchHistory,
  updateInfluencerAnalysis,
} from "../db";

export const analysisRouter = router({
  // 搜索博主并创建分析任务
  search: protectedProcedure
    .input(z.object({ nickname: z.string().min(1).max(255) }))
    .mutation(async ({ ctx, input }) => {
      const { nickname } = input;
      const userId = ctx.user.id;

      // 检查是否已有该博主的分析记录
      const existing = await getInfluencerAnalysisByNickname(nickname, userId);
      if (existing && existing.status === "completed") {
        // 如果已有完成的分析，直接返回
        await addSearchHistory(userId, nickname, existing.id);
        return { id: existing.id, status: "completed", isNew: false };
      }

      // 创建新的分析记录
      const result = await createInfluencerAnalysis({
        nickname,
        userId,
        status: "pending",
      });

      // 记录搜索历史
      const analysisId = (result as any).insertId || result[0];
      await addSearchHistory(userId, nickname, analysisId);

      return { id: analysisId, status: "pending", isNew: true };
    }),

  // 获取分析结果
  getResult: protectedProcedure
    .input(z.object({ id: z.number() }))
    .query(async ({ input }) => {
      const analysis = await getInfluencerAnalysisById(input.id);
      return analysis;
    }),

  // 获取用户的分析历史
  getHistory: protectedProcedure.query(async ({ ctx }) => {
    const history = await getUserAnalysisHistory(ctx.user.id, 20);
    return history;
  }),

  // 获取搜索历史
  getSearchHistory: protectedProcedure.query(async ({ ctx }) => {
    const history = await getUserSearchHistory(ctx.user.id, 50);
    return history;
  }),

  // 更新分析状态（内部使用）
  updateStatus: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        status: z.enum(["pending", "analyzing", "completed", "failed"]),
        errorMessage: z.string().optional(),
      })
    )
    .mutation(async ({ input }) => {
      await updateInfluencerAnalysis(input.id, {
        status: input.status,
        errorMessage: input.errorMessage,
      });
      return { success: true };
    }),

  // 保存分析结果（内部使用）
  saveAnalysis: protectedProcedure
    .input(
      z.object({
        id: z.number(),
        totalFollowers: z.number().optional(),
        totalViews: z.number().optional(),
        contentThemes: z.array(z.object({ name: z.string(), percentage: z.number() })).optional(),
        interactionData: z.array(z.object({ platform: z.string(), percentage: z.number() })).optional(),
        contentAnalysis: z.string().optional(),
        businessModel: z.string().optional(),
        keyInsights: z.array(z.string()).optional(),
        platforms: z.record(z.string(), z.any()).optional(),
      })
    )
    .mutation(async ({ input }) => {
      const { id, ...data } = input;
      await updateInfluencerAnalysis(id, {
        ...data,
        status: "completed",
      });
      return { success: true };
    }),
});

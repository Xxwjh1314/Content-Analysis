import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { ArrowLeft, Loader2, AlertCircle } from "lucide-react";
import { useLocation, useRoute } from "wouter";
import { Streamdown } from "streamdown";
import ShareButton from "@/components/ShareButton";
import ExportPDF from "@/components/ExportPDF";
import { useRef } from "react";

export default function ResultPage() {
  const [, params] = useRoute("/result/:id");
  const [, setLocation] = useLocation();
  const id = params?.id ? parseInt(params.id) : null;
  const contentRef = useRef<HTMLDivElement>(null);

  const resultQuery = trpc.analysis.getResult.useQuery(
    { id: id! },
    { enabled: !!id }
  );

  if (!id) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">无效的分析ID</p>
          <Button onClick={() => setLocation("/")} className="mt-4">
            返回搜索
          </Button>
        </div>
      </div>
    );
  }

  if (resultQuery.isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">加载分析结果中...</p>
        </div>
      </div>
    );
  }

  if (resultQuery.error || !resultQuery.data) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
          <p className="text-lg text-muted-foreground">
            {resultQuery.error?.message || "无法加载分析结果"}
          </p>
          <Button onClick={() => setLocation("/")} className="mt-4">
            返回搜索
          </Button>
        </div>
      </div>
    );
  }

  const data = resultQuery.data;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-8 px-4 sticky top-0 z-40 shadow-lg">
        <div className="container max-w-6xl mx-auto flex items-center justify-between">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-white hover:bg-white/20"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            返回
          </Button>
          <h1 className="text-2xl md:text-3xl font-bold font-heading">{data.nickname} 分析报告</h1>
          <div className="w-20" /> {/* Spacer for alignment */}
        </div>
      </div>

      <div className="container max-w-6xl mx-auto px-4 py-12">
        {data.status === "pending" || data.status === "analyzing" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <Loader2 className="h-12 w-12 animate-spin text-primary mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">
              {data.status === "pending" ? "等待分析..." : "正在分析中..."}
            </p>
            <p className="text-sm text-muted-foreground mt-2">
              这可能需要几分钟时间，请稍候...
            </p>
          </motion.div>
        ) : data.status === "failed" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
            <p className="text-lg text-muted-foreground">分析失败</p>
            {data.errorMessage && (
              <p className="text-sm text-red-500 mt-2">{data.errorMessage}</p>
            )}
            <Button onClick={() => setLocation("/")} className="mt-4">
              返回搜索
            </Button>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
            ref={contentRef}
          >
            {/* Key Stats */}
            {data.totalFollowers && (
              <Card className="shadow-lg border-none">
                <CardHeader className="bg-primary/5 border-b border-primary/10">
                  <CardTitle className="text-primary">核心数据</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">全网粉丝</p>
                      <p className="text-2xl font-bold text-primary">
                        {(data.totalFollowers / 1000000).toFixed(1)}M
                      </p>
                    </div>
                    {data.totalViews && (
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">全网播放</p>
                        <p className="text-2xl font-bold text-primary">
                          {(data.totalViews / 100000000).toFixed(1)}亿
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Content Analysis */}
            {data.contentAnalysis && (
              <Card className="shadow-lg border-none">
                <CardHeader className="bg-secondary/5 border-b border-secondary/10">
                  <CardTitle className="text-secondary">内容策略分析</CardTitle>
                </CardHeader>
                <CardContent className="p-6 prose prose-sm max-w-none">
                  <Streamdown>{data.contentAnalysis}</Streamdown>
                </CardContent>
              </Card>
            )}

            {/* Business Model */}
            {data.businessModel && (
              <Card className="shadow-lg border-none">
                <CardHeader className="bg-accent/5 border-b border-accent/10">
                  <CardTitle className="text-accent">商业模式拆解</CardTitle>
                </CardHeader>
                <CardContent className="p-6 prose prose-sm max-w-none">
                  <Streamdown>{data.businessModel}</Streamdown>
                </CardContent>
              </Card>
            )}

            {/* Key Insights */}
            {data.keyInsights && data.keyInsights.length > 0 && (
              <Card className="shadow-lg border-none">
                <CardHeader className="bg-primary/5 border-b border-primary/10">
                  <CardTitle className="text-primary">关键洞察</CardTitle>
                </CardHeader>
                <CardContent className="p-6">
                  <ul className="space-y-3">
                    {data.keyInsights.map((insight, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="text-primary font-bold">•</span>
                        <span className="text-muted-foreground">{insight}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 justify-center pt-8">
              <Button onClick={() => setLocation("/")} variant="outline" className="px-8">
                新建分析
              </Button>
              <ShareButton
                nickname={data.nickname}
                reportId={id!}
                title="全域数据分析报告"
                description={`查看${data.nickname}的专业数据分析报告，包含内容策略分析和商业模式拆解`}
              />
              <ExportPDF nickname={data.nickname} reportId={id!} contentRef={contentRef} />
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

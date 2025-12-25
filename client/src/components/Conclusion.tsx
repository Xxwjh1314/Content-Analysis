import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { CheckCircle2, Download } from "lucide-react";

export default function Conclusion() {
  return (
    <section className="py-24 bg-white">
      <div className="container px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary mb-6">
              总结与建议
            </h2>
            <div className="prose prose-lg text-muted-foreground mb-8">
              <p>
                「小Lin说」的成功不仅在于高质量的内容产出，更在于其对多平台生态的深刻理解和精细化运营。她证明了在泛娱乐时代，<strong>深度、专业的硬核知识依然具有巨大的市场价值</strong>。
              </p>
            </div>
            
            <div className="flex gap-4">
              <Button size="lg" className="rounded-full bg-primary text-white hover:bg-primary/90 shadow-lg shadow-primary/20">
                <Download className="mr-2 h-4 w-4" /> 下载完整报告 (PDF)
              </Button>
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-xl font-bold text-primary mb-4">给创作者的策略建议</h3>
            {[
              "强化专业人设与品牌故事，建立深度信任",
              "坚持内容价值，将复杂概念通俗化、趣味化",
              "实施精细化多平台运营，不搞一刀切",
              "构建多元化商业变现路径，提升抗风险能力"
            ].map((item, i) => (
              <Card key={i} className="border-l-4 border-l-secondary shadow-sm hover:shadow-md transition-all">
                <CardContent className="p-4 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-secondary mt-0.5 flex-shrink-0" />
                  <p className="font-medium text-slate-700">{item}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="mt-24 pt-8 border-t text-center text-sm text-muted-foreground">
          <p>© 2025 Manus AI Analysis. Based on public data and third-party reports.</p>
        </div>
      </div>
    </section>
  );
}

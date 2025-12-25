import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Globe, Lightbulb, LineChart, Zap } from "lucide-react";

const contentThemes = [
  {
    title: "商业模式与行业分析",
    percentage: "40%",
    icon: <LineChart className="w-6 h-6 text-white" />,
    color: "bg-rose-500",
    desc: "深度剖析热门企业（如胖东来）和产业发展（如IP经济），帮助用户理解商业运作逻辑。"
  },
  {
    title: "宏观经济与国际关系",
    percentage: "25%",
    icon: <Globe className="w-6 h-6 text-white" />,
    color: "bg-blue-500",
    desc: "解读全球经济格局和时事热点（如中美关系、全球经济展望）。"
  },
  {
    title: "金融市场与产品",
    percentage: "20%",
    icon: <Zap className="w-6 h-6 text-white" />,
    color: "bg-amber-500",
    desc: "普及复杂的金融概念（如稳定币、期货），降低理解门槛。"
  },
  {
    title: "科技前沿与新兴产业",
    percentage: "15%",
    icon: <Lightbulb className="w-6 h-6 text-white" />,
    color: "bg-purple-500",
    desc: "关注AI、人形机器人等未来趋势，展现前瞻性洞察。"
  }
];

const viralCases = [
  { title: "美团和京东，有完没完...", views: "38.9万互动", tag: "社会热点" },
  { title: "胖东来，为什么走不出河南？", views: "20.4万互动", tag: "商业分析" },
  { title: "中国经济2025", views: "41.4万互动", tag: "宏观经济" },
];

export default function ContentStrategy() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-slate-50 -skew-x-12 transform origin-top-right -z-10" />

      <div className="container px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16">
          
          {/* Left Column: Strategy & Themes */}
          <div className="lg:w-3/5 space-y-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary mb-6">
                内容策略深度拆解
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed">
                以商业分析为主，兼顾宏观、金融、科技的多元化内容矩阵，满足了不同层次用户的求知欲。
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-6">
              {contentThemes.map((theme, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-all duration-300 border-l-4 border-l-transparent hover:border-l-primary group">
                    <CardContent className="p-6">
                      <div className={`w-12 h-12 rounded-xl ${theme.color} flex items-center justify-center mb-4 shadow-md group-hover:scale-110 transition-transform`}>
                        {theme.icon}
                      </div>
                      <div className="flex justify-between items-center mb-2">
                        <h3 className="font-bold text-lg">{theme.title}</h3>
                        <span className="text-sm font-mono font-bold text-muted-foreground bg-slate-100 px-2 py-1 rounded">{theme.percentage}</span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {theme.desc}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Viral Analysis */}
          <div className="lg:w-2/5 space-y-8">
            <div className="bg-primary/5 rounded-3xl p-8 border border-primary/10">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center">
                <Zap className="w-6 h-6 mr-2 text-accent" /> 爆款方法论
              </h3>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <h4 className="font-bold text-lg">1. 精准捕捉共振</h4>
                  <p className="text-sm text-muted-foreground">无论是外卖商战还是胖东来，精准触及大众日常生活的痛点。</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-lg">2. 权威解读宏大叙事</h4>
                  <p className="text-sm text-muted-foreground">利用专业背景为用户提供理解复杂经济现象的权威视角。</p>
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-lg">3. 复杂知识降维</h4>
                  <p className="text-sm text-muted-foreground">"一口气了解"系列将高门槛金融知识系统化、趣味化。</p>
                </div>
              </div>
            </div>

            <Card className="shadow-xl border-none bg-gradient-to-br from-slate-900 to-slate-800 text-white">
              <CardHeader>
                <CardTitle className="text-lg font-medium text-slate-300">爆款案例 Top 3</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {viralCases.map((item, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-default">
                    <div>
                      <p className="font-medium text-sm mb-1">{item.title}</p>
                      <Badge variant="secondary" className="text-xs bg-white/20 text-white hover:bg-white/30 border-none">{item.tag}</Badge>
                    </div>
                    <span className="text-accent font-mono font-bold text-sm">{item.views}</span>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
}

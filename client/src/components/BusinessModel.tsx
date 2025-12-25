import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { BookOpen, Briefcase, DollarSign, Users } from "lucide-react";

export default function BusinessModel() {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 opacity-20">
        <img 
          src="/images/business-model-bg.png" 
          alt="Business Model Background" 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="container px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading mb-6">
            商业模式闭环
          </h2>
          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            构建了以内容为核心，辐射广告、出版、知识付费和商业活动的多元化商业生态。
          </p>
        </div>

        <div className="relative">
          {/* Central Core */}
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center border border-white/20 z-20 hidden lg:flex">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white">优质内容</h3>
              <p className="text-xs text-slate-300">流量核心</p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "商业广告",
                icon: <DollarSign className="w-8 h-8 text-emerald-400" />,
                desc: "核心收入来源。包括品牌植入（如护肤品）及定制专题（如富途moomoo、OKX）。",
                percent: "50%+"
              },
              {
                title: "平台分成",
                icon: <Users className="w-8 h-8 text-blue-400" />,
                desc: "主要来自YouTube广告分成。长视频高完播率带来可观收益。",
                percent: "~25%"
              },
              {
                title: "书籍出版",
                icon: <BookOpen className="w-8 h-8 text-amber-400" />,
                desc: "畅销书《时势》版税收入，同时巩固专家权威地位。",
                percent: "~10%"
              },
              {
                title: "知识付费",
                icon: <Briefcase className="w-8 h-8 text-purple-400" />,
                desc: "Offer帮求职平台。将公域流量转化为私域高价值服务。",
                percent: "高潜"
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
              >
                <Card className="bg-white/5 border-white/10 hover:bg-white/10 transition-colors h-full backdrop-blur-sm">
                  <CardContent className="p-6 flex flex-col items-center text-center h-full">
                    <div className="p-4 bg-white/5 rounded-full mb-6 ring-1 ring-white/20">
                      {item.icon}
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white">{item.title}</h3>
                    <p className="text-sm text-slate-300 mb-4 flex-grow leading-relaxed">
                      {item.desc}
                    </p>
                    <div className="mt-auto pt-4 border-t border-white/10 w-full">
                      <span className="text-xs text-slate-400 uppercase tracking-wider">估算占比</span>
                      <p className="text-2xl font-mono font-bold text-white mt-1">{item.percent}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-gradient-to-r from-secondary/20 to-accent/20 rounded-2xl p-8 border border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold mb-2">Offer帮：商业闭环的关键</h3>
              <p className="text-slate-300">
                "内容引流 → 社区沉淀 → 知识付费"的完美闭环。通过全网免费内容吸引关注，引流至私域平台提供高价值求职服务。
              </p>
            </div>
            <div className="md:w-1/3 flex justify-center">
               <div className="flex items-center gap-2 px-6 py-3 bg-white/10 rounded-full border border-white/20">
                  <span className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></span>
                  <span className="font-mono font-bold">可持续增长引擎</span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

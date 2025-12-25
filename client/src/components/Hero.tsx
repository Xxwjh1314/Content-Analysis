import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight, BarChart2, PlayCircle } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative w-full min-h-[90vh] flex items-center justify-center overflow-hidden bg-background">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/images/hero-bg.png" 
          alt="Financial Data Background" 
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-transparent" />
      </div>

      <div className="container relative z-10 px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-2 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center space-y-8"
          >
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-secondary/30 bg-secondary/10 px-3 py-1 text-sm font-medium text-secondary backdrop-blur-sm">
                <span className="flex h-2 w-2 rounded-full bg-secondary mr-2 animate-pulse"></span>
                全域数据深度洞察
              </div>
              <h1 className="text-4xl font-black tracking-tighter sm:text-5xl xl:text-7xl/none font-heading text-primary">
                商业财经<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-accent">
                  不无聊
                </span>
              </h1>
              <p className="max-w-[600px] text-muted-foreground md:text-xl font-sans leading-relaxed">
                基于全网2000万+粉丝数据，深度拆解博主「小Lin说」的内容策略与商业模式。理性数据与感性叙事的完美交织。
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white rounded-full px-8 h-12 text-base font-medium shadow-lg shadow-primary/20 transition-all hover:scale-105" onClick={() => window.location.href = '/search'}>
                开始分析 <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-base font-medium border-primary/20 hover:bg-primary/5 hover:text-primary transition-all" onClick={() => window.location.href = '#insights'}>
                <PlayCircle className="mr-2 h-4 w-4" /> 了解更多
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border/50">
              <div>
                <h3 className="text-3xl font-bold font-mono text-primary">2000w+</h3>
                <p className="text-sm text-muted-foreground font-medium">全网粉丝</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold font-mono text-primary">6.3亿+</h3>
                <p className="text-sm text-muted-foreground font-medium">全网播放</p>
              </div>
              <div>
                <h3 className="text-3xl font-bold font-mono text-primary">92%</h3>
                <p className="text-sm text-muted-foreground font-medium">抖音互动占比</p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block relative"
          >
            <div className="relative w-full aspect-square max-w-[600px] mx-auto">
              {/* Floating Cards Effect */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                className="absolute top-0 right-0 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50 max-w-[200px]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-red-100 rounded-lg text-red-600">
                    <BarChart2 size={20} />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 font-bold">互动增长</p>
                    <p className="text-lg font-bold text-gray-900">+124%</p>
                  </div>
                </div>
                <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-red-500 w-[70%]"></div>
                </div>
              </motion.div>

              <motion.div 
                animate={{ y: [0, 15, 0] }}
                transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-10 left-0 z-20 bg-white/80 backdrop-blur-md p-4 rounded-2xl shadow-xl border border-white/50"
              >
                <div className="flex items-center gap-4">
                  <img src="/images/profile-illustration.png" alt="Profile" className="w-12 h-12 rounded-full border-2 border-white shadow-sm" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">小Lin说</p>
                    <p className="text-xs text-gray-500">财经博主 / 创业者</p>
                  </div>
                </div>
              </motion.div>

              {/* Main Visual Placeholder - Abstract 3D Element */}
              <div className="w-full h-full rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white/20 bg-gradient-to-br from-secondary/20 to-accent/20 backdrop-blur-sm flex items-center justify-center">
                 <div className="text-center p-8">
                    <div className="w-32 h-32 bg-gradient-to-tr from-secondary to-accent rounded-full mx-auto mb-6 blur-3xl opacity-50 animate-pulse"></div>
                    <h3 className="text-2xl font-bold text-primary mb-2">数据驱动内容</h3>
                    <p className="text-muted-foreground">理性分析与感性表达的完美平衡</p>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

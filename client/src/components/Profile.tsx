import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Briefcase, GraduationCap, TrendingUp } from "lucide-react";

export default function Profile() {
  const experiences = [
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: "北京大学",
      subtitle: "经济学院 本科",
      color: "bg-blue-100 text-blue-700"
    },
    {
      icon: <GraduationCap className="w-5 h-5" />,
      title: "哥伦比亚大学",
      subtitle: "金融数学 硕士",
      color: "bg-indigo-100 text-indigo-700"
    },
    {
      icon: <Briefcase className="w-5 h-5" />,
      title: "J.P. Morgan",
      subtitle: "前华尔街分析师",
      color: "bg-slate-100 text-slate-700"
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: "Offer帮",
      subtitle: "创始人 & CEO",
      color: "bg-rose-100 text-rose-700"
    }
  ];

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary">
            专业背景与核心定位
          </h2>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            横跨学术、金融实战与互联网创业的复合型经历，是其建立用户信任的基石。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
              <img 
                src="/images/profile-illustration.png" 
                alt="小Lin说 Profile" 
                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
                <h3 className="text-2xl font-bold mb-1">小Lin说 (Lindsay)</h3>
                <p className="text-white/80">商业财经博主 / 创业者</p>
              </div>
            </div>
            {/* Decorative elements */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/20 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <div className="space-y-8">
            <div className="grid sm:grid-cols-2 gap-4">
              {experiences.map((exp, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <Card className="border-none shadow-md hover:shadow-lg transition-shadow duration-300 bg-slate-50/50">
                    <CardContent className="p-6 flex items-start space-x-4">
                      <div className={`p-3 rounded-xl ${exp.color}`}>
                        {exp.icon}
                      </div>
                      <div>
                        <h4 className="font-bold text-lg text-primary">{exp.title}</h4>
                        <p className="text-sm text-muted-foreground">{exp.subtitle}</p>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="bg-primary/5 p-8 rounded-3xl border border-primary/10"
            >
              <h4 className="text-xl font-bold text-primary mb-4 flex items-center">
                <span className="w-1 h-6 bg-accent rounded-full mr-3"></span>
                核心定位：商业财经不无聊
              </h4>
              <p className="text-muted-foreground leading-relaxed mb-6">
                致力于将复杂的商业财经知识以生动有趣的方式呈现给大众。核心在于简化复杂经济逻辑，让更多人能够轻松理解财经知识。
              </p>
              <div className="flex flex-wrap gap-2">
                <Badge variant="secondary" className="bg-white hover:bg-white text-secondary-foreground px-3 py-1 text-sm shadow-sm">#专业权威</Badge>
                <Badge variant="secondary" className="bg-white hover:bg-white text-secondary-foreground px-3 py-1 text-sm shadow-sm">#通俗易懂</Badge>
                <Badge variant="secondary" className="bg-white hover:bg-white text-secondary-foreground px-3 py-1 text-sm shadow-sm">#女性视角</Badge>
                <Badge variant="secondary" className="bg-white hover:bg-white text-secondary-foreground px-3 py-1 text-sm shadow-sm">#干货满满</Badge>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Bar, BarChart, Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const platformStats = [
  { name: '抖音', followers: 1072.1, color: '#000000', label: '1072.1万' },
  { name: 'B站', followers: 634.4, color: '#00A1D6', label: '634.4万' },
  { name: 'YouTube', followers: 265, color: '#FF0000', label: '265万' },
  { name: '小红书', followers: 10, color: '#FF2442', label: '10万+' },
];

const interactionData = [
  { name: '抖音', value: 92.12, color: '#000000' },
  { name: '小红书等', value: 2.42, color: '#FF2442' },
  { name: '微博', value: 2.35, color: '#E6162D' },
  { name: '公众号', value: 2.95, color: '#07C160' },
  { name: 'B站', value: 0.16, color: '#00A1D6' },
];

export default function PlatformData() {
  return (
    <section className="py-24 bg-slate-50 relative">
      <div className="container px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-heading text-primary mb-4">
            全平台数据表现
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            抖音是核心互动阵地，B站与YouTube沉淀深度内容，构建了全网2000万+粉丝的庞大影响力矩阵。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Followers Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Card className="h-full border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-primary/10 pb-4">
                <CardTitle className="text-xl font-bold text-primary flex items-center">
                  <span className="w-2 h-8 bg-secondary rounded-full mr-3"></span>
                  各平台粉丝量对比 (万)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={platformStats} layout="vertical" margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                    <XAxis type="number" hide />
                    <YAxis dataKey="name" type="category" width={60} tick={{ fontSize: 14, fontWeight: 500 }} axisLine={false} tickLine={false} />
                    <Tooltip 
                      cursor={{ fill: 'transparent' }}
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Bar dataKey="followers" radius={[0, 20, 20, 0]} barSize={40}>
                      {platformStats.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </motion.div>

          {/* Interaction Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Card className="h-full border-none shadow-xl bg-white overflow-hidden">
              <CardHeader className="bg-primary/5 border-b border-primary/10 pb-4">
                <CardTitle className="text-xl font-bold text-primary flex items-center">
                  <span className="w-2 h-8 bg-accent rounded-full mr-3"></span>
                  全网互动量占比
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 h-[400px] flex items-center justify-center relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={interactionData}
                      cx="50%"
                      cy="50%"
                      innerRadius={80}
                      outerRadius={120}
                      paddingAngle={2}
                      dataKey="value"
                    >
                      {interactionData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)' }}
                    />
                    <Legend verticalAlign="bottom" height={36} iconType="circle" />
                  </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-center">
                    <p className="text-3xl font-black text-primary">92%</p>
                    <p className="text-sm text-muted-foreground font-medium">抖音互动占比</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Key Insights */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          {[
            { title: "抖音：核心互动阵地", desc: "声量占比不足20%，却贡献了92%的互动量，传播效率极高。", color: "border-l-4 border-black" },
            { title: "B站/YouTube：深度沉淀", desc: "长视频内容的核心阵地，粉丝粘性高，适合深度知识科普。", color: "border-l-4 border-red-500" },
            { title: "小红书：口碑发酵", desc: "更多作为被动推荐和口碑传播的渠道，专业影响力外溢明显。", color: "border-l-4 border-rose-500" }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + i * 0.1 }}
              className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all ${item.color}`}
            >
              <h3 className="font-bold text-lg mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

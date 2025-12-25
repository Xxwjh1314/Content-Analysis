import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { trpc } from "@/lib/trpc";
import { motion } from "framer-motion";
import { Search, Loader2, AlertCircle, History } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

export default function SearchPage() {
  const [nickname, setNickname] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [, setLocation] = useLocation();

  const searchMutation = trpc.analysis.search.useMutation({
    onSuccess: (data) => {
      setIsSearching(false);
      if (data.id) {
        setLocation(`/result/${data.id}`);
      }
    },
    onError: () => {
      setIsSearching(false);
    },
  });

  const historyQuery = trpc.analysis.getSearchHistory.useQuery();

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nickname.trim()) return;
    
    setIsSearching(true);
    searchMutation.mutate({ nickname: nickname.trim() });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <div className="bg-gradient-to-r from-primary to-secondary text-white py-16 px-4">
        <div className="container max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-heading">
              博主全域分析平台
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              输入任何博主昵称，即可自动生成多平台数据分析和商业模式拆解报告
            </p>
          </motion.div>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto px-4 py-12">
        {/* Search Form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSearch}
          className="mb-12"
        >
          <Card className="shadow-xl border-none">
            <CardContent className="p-8">
              <div className="flex gap-3">
                <Input
                  placeholder="输入博主昵称，例如：小Lin说、李佳琦、罗永浩..."
                  value={nickname}
                  onChange={(e) => setNickname(e.target.value)}
                  disabled={isSearching}
                  className="text-lg h-12 px-4 border-primary/20 focus:border-primary"
                />
                <Button
                  type="submit"
                  disabled={isSearching || !nickname.trim()}
                  className="bg-primary hover:bg-primary/90 text-white px-8 h-12 rounded-lg font-medium shadow-lg shadow-primary/20"
                >
                  {isSearching ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      分析中...
                    </>
                  ) : (
                    <>
                      <Search className="mr-2 h-4 w-4" />
                      分析
                    </>
                  )}
                </Button>
              </div>
              {searchMutation.error && (
                <div className="mt-4 flex items-center gap-2 text-red-600 text-sm">
                  <AlertCircle className="h-4 w-4" />
                  <span>{searchMutation.error.message}</span>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.form>

        {/* Search History */}
        {historyQuery.data && historyQuery.data.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-4">
                <History className="h-5 w-5 text-primary" />
                <h2 className="text-xl font-bold text-primary">搜索历史</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {historyQuery.data.slice(0, 9).map((item, index) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <Card
                      className="cursor-pointer hover:shadow-lg transition-all hover:border-primary/50 group"
                      onClick={() => {
                        if (item.analysisId) {
                          setLocation(`/result/${item.analysisId}`);
                        }
                      }}
                    >
                      <CardContent className="p-4">
                        <p className="font-medium text-primary group-hover:text-secondary transition-colors">
                          {item.nickname}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {new Date(item.createdAt).toLocaleDateString("zh-CN")}
                        </p>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="grid md:grid-cols-3 gap-6 mt-16"
        >
          {[
            {
              title: "全平台数据",
              desc: "抖音、小红书、B站、YouTube 一站式数据汇总",
              icon: "📊",
            },
            {
              title: "内容分析",
              desc: "AI驱动的内容策略分析，洞察创作规律",
              icon: "🔍",
            },
            {
              title: "商业拆解",
              desc: "深度剖析变现模式和商业生态",
              icon: "💰",
            },
          ].map((feature, i) => (
            <Card key={i} className="border-none shadow-md hover:shadow-lg transition-all">
              <CardContent className="p-6 text-center">
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.desc}</p>
              </CardContent>
            </Card>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

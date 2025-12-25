import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { Share2, Copy, MessageCircle, Heart, Send } from "lucide-react";
import { useState } from "react";

interface ShareButtonProps {
  nickname: string;
  reportId: number;
  title?: string;
  description?: string;
}

export default function ShareButton({
  nickname,
  reportId,
  title = "博主全域分析报告",
  description = "查看这份专业的博主数据分析报告",
}: ShareButtonProps) {
  const [isCopying, setIsCopying] = useState(false);

  // 生成报告链接
  const reportUrl = `${window.location.origin}/result/${reportId}`;
  const encodedUrl = encodeURIComponent(reportUrl);
  const encodedTitle = encodeURIComponent(`${nickname} - ${title}`);
  const encodedDesc = encodeURIComponent(description);

  // 复制链接到剪贴板
  const handleCopyLink = async () => {
    setIsCopying(true);
    try {
      await navigator.clipboard.writeText(reportUrl);
      toast.success("链接已复制到剪贴板！");
    } catch (error) {
      toast.error("复制失败，请重试");
    } finally {
      setIsCopying(false);
    }
  };

  // 微博分享
  const handleShareWeibo = () => {
    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodedUrl}&title=${encodedTitle}`;
    window.open(weiboUrl, "_blank", "width=600,height=400");
    toast.success("正在打开微博分享...");
  };

  // 微信分享（打开二维码生成页面）
  const handleShareWeChat = () => {
    const wechatUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedUrl}`;
    const qrWindow = window.open("", "_blank", "width=400,height=500");
    if (qrWindow) {
      qrWindow.document.write(`
        <html>
          <head>
            <title>微信分享 - ${nickname}</title>
            <style>
              body { font-family: Arial; text-align: center; padding: 20px; background: #f5f5f5; }
              .container { background: white; padding: 30px; border-radius: 8px; max-width: 400px; margin: 0 auto; }
              h2 { color: #333; }
              img { width: 300px; height: 300px; margin: 20px 0; }
              p { color: #666; font-size: 14px; }
            </style>
          </head>
          <body>
            <div class="container">
              <h2>微信分享</h2>
              <p>使用微信扫描下方二维码分享报告</p>
              <img src="${wechatUrl}" alt="微信分享二维码" />
              <p style="margin-top: 20px; font-size: 12px;">报告链接: ${reportUrl}</p>
            </div>
          </body>
        </html>
      `);
      qrWindow.document.close();
    }
    toast.success("微信分享二维码已生成！");
  };

  // 抖音分享（复制链接后提示用户手动分享）
  const handleShareDouyin = () => {
    handleCopyLink();
    toast.info("链接已复制，请在抖音中手动分享");
  };

  // 复制分享文案
  const handleCopyShareText = async () => {
    const shareText = `推荐查看《${nickname}》的全域数据分析报告！\n\n${description}\n\n${reportUrl}`;
    try {
      await navigator.clipboard.writeText(shareText);
      toast.success("分享文案已复制！");
    } catch (error) {
      toast.error("复制失败，请重试");
    }
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className="gap-2 border-primary/20 hover:bg-primary/5 hover:text-primary transition-all"
        >
          <Share2 className="h-4 w-4" />
          分享报告
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-56">
        {/* 复制链接 */}
        <DropdownMenuItem onClick={handleCopyLink} disabled={isCopying}>
          <Copy className="mr-2 h-4 w-4" />
          <span>复制报告链接</span>
        </DropdownMenuItem>

        {/* 复制分享文案 */}
        <DropdownMenuItem onClick={handleCopyShareText}>
          <MessageCircle className="mr-2 h-4 w-4" />
          <span>复制分享文案</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        {/* 社交媒体分享 */}
        <DropdownMenuItem onClick={handleShareWeibo}>
          <Heart className="mr-2 h-4 w-4 text-red-500" />
          <span>分享到微博</span>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleShareWeChat}>
          <Send className="mr-2 h-4 w-4 text-green-500" />
          <span>分享到微信</span>
        </DropdownMenuItem>

        <DropdownMenuItem onClick={handleShareDouyin}>
          <Share2 className="mr-2 h-4 w-4 text-black" />
          <span>分享到抖音</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

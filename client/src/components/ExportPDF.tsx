import { Button } from "@/components/ui/button";
import { Download, Loader2 } from "lucide-react";
import { useState, useRef } from "react";
import { toast } from "sonner";
import html2pdf from "html2pdf.js";

interface ExportPDFProps {
  nickname: string;
  reportId: number;
  contentRef: React.RefObject<HTMLDivElement | null>;
}

export default function ExportPDF({ nickname, reportId, contentRef }: ExportPDFProps) {
  const [isExporting, setIsExporting] = useState(false);

  const handleExportPDF = async () => {
    if (!contentRef.current) {
      toast.error("无法找到报告内容");
      return;
    }

    setIsExporting(true);
    try {
      // 创建一个临时容器，用于存放要导出的内容
      const element = contentRef.current;
      
      // 配置PDF导出选项
      const options = {
        margin: [10, 10, 10, 10] as [number, number, number, number], // 上右下左边距（毫米）
        filename: `${nickname}_分析报告_${new Date().toISOString().split('T')[0]}.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, allowTaint: true },
        jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
        pagebreak: { mode: ["avoid-all", "css", "legacy"] },
      };

      // 使用html2pdf生成PDF
      await (html2pdf() as any).set(options).from(element).save();
      
      toast.success(`报告已导出为 PDF 文件！`);
    } catch (error) {
      console.error("PDF导出失败:", error);
      toast.error("PDF导出失败，请重试");
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <Button
      onClick={handleExportPDF}
      disabled={isExporting}
      className="bg-primary hover:bg-primary/90 text-white px-8 gap-2"
    >
      {isExporting ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" />
          导出中...
        </>
      ) : (
        <>
          <Download className="h-4 w-4" />
          下载报告
        </>
      )}
    </Button>
  );
}

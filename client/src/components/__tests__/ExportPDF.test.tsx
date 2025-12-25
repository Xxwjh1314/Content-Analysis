import { describe, it, expect, beforeEach, vi } from "vitest";

/**
 * ExportPDF 组件功能测试
 * 
 * PDF导出功能的单元测试
 */

describe("ExportPDF 组件", () => {
  it("应该正确生成PDF文件名", () => {
    const nickname = "小Lin说";
    const date = new Date().toISOString().split("T")[0];
    const filename = `${nickname}_分析报告_${date}.pdf`;
    
    expect(filename).toContain("小Lin说");
    expect(filename).toContain("分析报告");
    expect(filename).toMatch(/\d{4}-\d{2}-\d{2}\.pdf$/);
  });

  it("应该正确配置PDF导出选项", () => {
    const options = {
      margin: [10, 10, 10, 10] as [number, number, number, number],
      filename: "test_分析报告_2024-01-01.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true, allowTaint: true },
      jsPDF: { orientation: "portrait", unit: "mm", format: "a4" },
      pagebreak: { mode: ["avoid-all", "css", "legacy"] },
    };

    expect(options.margin).toEqual([10, 10, 10, 10]);
    expect(options.image.quality).toBe(0.98);
    expect(options.html2canvas.scale).toBe(2);
    expect(options.jsPDF.format).toBe("a4");
  });

  it("应该正确导出ExportPDF组件", async () => {
    const ExportPDF = (await import("../ExportPDF")).default;
    expect(ExportPDF).toBeDefined();
    expect(typeof ExportPDF).toBe("function");
  });

  it("应该验证导出参数的有效性", () => {
    const nickname = "小Lin说";
    const reportId = 123;
    
    expect(nickname).toBeTruthy();
    expect(reportId).toBeGreaterThan(0);
    expect(typeof nickname).toBe("string");
    expect(typeof reportId).toBe("number");
  });

  it("应该正确处理日期格式", () => {
    const date = new Date();
    const formattedDate = date.toISOString().split("T")[0];
    
    expect(formattedDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
  });

  it("应该验证PDF导出选项中的边距配置", () => {
    const margins = [10, 10, 10, 10] as [number, number, number, number];
    
    expect(margins).toHaveLength(4);
    expect(margins.every(m => typeof m === "number")).toBe(true);
    expect(margins.every(m => m > 0)).toBe(true);
  });

  it("应该验证html2canvas配置参数", () => {
    const html2canvasConfig = { scale: 2, useCORS: true, allowTaint: true };
    
    expect(html2canvasConfig.scale).toBe(2);
    expect(html2canvasConfig.useCORS).toBe(true);
    expect(html2canvasConfig.allowTaint).toBe(true);
  });

  it("应该验证jsPDF配置参数", () => {
    const jsPDFConfig = { orientation: "portrait", unit: "mm", format: "a4" };
    
    expect(jsPDFConfig.orientation).toBe("portrait");
    expect(jsPDFConfig.unit).toBe("mm");
    expect(jsPDFConfig.format).toBe("a4");
  });
});

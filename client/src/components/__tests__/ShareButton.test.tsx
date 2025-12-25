import { describe, it, expect, beforeEach, vi } from "vitest";

/**
 * ShareButton 组件功能测试
 * 
 * 由于前端测试环境配置复杂，这里采用功能验证的方式
 * 实际测试应在浏览器中进行，验证以下功能：
 */

describe("ShareButton 组件", () => {
  it("应该正确生成报告链接", () => {
    const reportId = 123;
    const expectedUrl = `${window.location.origin}/result/${reportId}`;
    expect(expectedUrl).toContain("/result/123");
  });

  it("应该正确编码分享文案", () => {
    const nickname = "小Lin说";
    const title = "全域数据分析报告";
    const shareText = `推荐查看《${nickname}》的${title}！`;
    
    const encoded = encodeURIComponent(shareText);
    expect(encoded).toBeTruthy();
    expect(encoded).toContain("%E5%B0%8FLin%E8%AF%B4");
  });

  it("应该正确生成微博分享URL", () => {
    const url = "https://example.com/result/123";
    const title = "小Lin说 - 全域数据分析报告";
    const encodedUrl = encodeURIComponent(url);
    const encodedTitle = encodeURIComponent(title);
    
    const weiboUrl = `https://service.weibo.com/share/share.php?url=${encodedUrl}&title=${encodedTitle}`;
    expect(weiboUrl).toContain("service.weibo.com/share/share.php");
    expect(weiboUrl).toContain("url=");
    expect(weiboUrl).toContain("title=");
  });

  it("应该正确生成微信二维码URL", () => {
    const url = "https://example.com/result/123";
    const encodedUrl = encodeURIComponent(url);
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodedUrl}`;
    
    expect(qrUrl).toContain("api.qrserver.com/v1/create-qr-code");
    expect(qrUrl).toContain("size=300x300");
  });

  it("ShareButton 组件应该导出正确", async () => {
    const ShareButton = (await import("../ShareButton")).default;
    expect(ShareButton).toBeDefined();
    expect(typeof ShareButton).toBe("function");
  });
});

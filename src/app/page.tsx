"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { renderMarkdown } from "@/lib/markdown";
import { type Theme, builtInThemes } from "@/lib/themes";
import { type Doc, getAllDocs, saveDoc, createDoc, deleteDoc, getActiveDocId, setActiveDocId } from "@/lib/docs";
import { ThemeStyleInjector } from "@/components/ThemeStyleInjector";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ThemeEditor } from "@/components/ThemeEditor";
import {
  Copy,
  Check,
  FileText,
  Plus,
  Trash2,
  ChevronDown,
  Download,
  FileCode,
  PanelLeftClose,
  PanelLeft,
  Palette,
  Settings2,
  Paintbrush,
} from "lucide-react";

export default function Home() {
  const [docs, setDocs] = useState<Doc[]>([]);
  const [activeDoc, setActiveDoc] = useState<Doc | null>(null);
  const [currentTheme, setCurrentTheme] = useState<Theme>(builtInThemes[0]);
  const [copied, setCopied] = useState<string | null>(null);
  const [showSidebar, setShowSidebar] = useState(true);
  const [showThemePanel, setShowThemePanel] = useState(false);
  const previewRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // 初始化加载
  useEffect(() => {
    const allDocs = getAllDocs();
    setDocs(allDocs);
    const activeId = getActiveDocId();
    const found = activeId ? allDocs.find((d) => d.id === activeId) : null;
    setActiveDoc(found || allDocs[0]);
    if (found || allDocs[0]) {
      const themeId = (found || allDocs[0]).themeId;
      const theme = builtInThemes.find((t) => t.id === themeId) || builtInThemes[0];
      setCurrentTheme(theme);
    }
  }, []);

  // 自动保存
  useEffect(() => {
    if (!activeDoc) return;
    const timer = setTimeout(() => {
      const title = activeDoc.content.split("\n").find((l) => l.trim().length > 0)?.replace(/^#+\s*/, "").substring(0, 30) || "未命名文档";
      const updated = { ...activeDoc, title, updatedAt: Date.now() };
      saveDoc(updated);
      setActiveDocId(updated.id);
      setDocs(getAllDocs());
    }, 600);
    return () => clearTimeout(timer);
  }, [activeDoc]);

  // 切换文档
  const switchDoc = useCallback((doc: Doc) => {
    setActiveDoc(doc);
    setActiveDocId(doc.id);
    const theme = builtInThemes.find((t) => t.id === doc.themeId) || builtInThemes[0];
    setCurrentTheme(theme);
  }, []);

  // 新建文档
  const handleCreateDoc = useCallback(() => {
    const doc = createDoc();
    setDocs(getAllDocs());
    switchDoc(doc);
    textareaRef.current?.focus();
  }, [switchDoc]);

  // 删除文档
  const handleDeleteDoc = useCallback(
    (id: string) => {
      const newDocs = deleteDoc(id);
      setDocs(newDocs);
      if (activeDoc?.id === id) {
        switchDoc(newDocs[0]);
      }
    },
    [activeDoc, switchDoc]
  );

  // 更新内容
  const updateContent = useCallback(
    (content: string) => {
      if (!activeDoc) return;
      setActiveDoc({ ...activeDoc, content });
    },
    [activeDoc]
  );

  // 更新主题
  const updateTheme = useCallback(
    (themeId: string | null) => {
      if (!themeId || !activeDoc) return;
      const theme = builtInThemes.find((t) => t.id === themeId);
      if (!theme) return;
      setCurrentTheme(theme);
      setActiveDoc({ ...activeDoc, themeId });
    },
    [activeDoc]
  );

  // 自定义主题CSS（编辑器修改）
  const handleCustomCSS = useCallback(
    (css: string) => {
      setCurrentTheme({ ...currentTheme, css });
    },
    [currentTheme]
  );

  // 复制到公众号
  const copyToWechat = useCallback(async () => {
    if (!previewRef.current) return;
    try {
      const html = previewRef.current.innerHTML;
      const fullHTML = `<section style="max-width:100%;box-sizing:border-box;word-wrap:break-word;font-size:16px;line-height:1.8;color:#333;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif;">
<style>${currentTheme.css}</style>
${html}
</section>`;
      const blob = new Blob([fullHTML], { type: "text/html" });
      const textBlob = new Blob([fullHTML], { type: "text/plain" });
      await navigator.clipboard.write([
        new ClipboardItem({ "text/html": blob, "text/plain": textBlob }),
      ]);
      setCopied("wechat");
      setTimeout(() => setCopied(null), 2000);
    } catch {
      setCopied(null);
    }
  }, [currentTheme]);

  // 复制纯 Markdown
  const copyMarkdown = useCallback(async () => {
    if (!activeDoc) return;
    await navigator.clipboard.writeText(activeDoc.content);
    setCopied("md");
    setTimeout(() => setCopied(null), 2000);
  }, [activeDoc]);

  // 导出 HTML 文件
  const exportHTML = useCallback(() => {
    if (!previewRef.current || !activeDoc) return;
    const html = previewRef.current.innerHTML;
    const fullHTML = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${activeDoc.title}</title>
<style>
body { max-width: 680px; margin: 0 auto; padding: 20px; font-family: -apple-system,BlinkMacSystemFont,'Helvetica Neue','PingFang SC','Hiragino Sans GB','Microsoft YaHei',sans-serif; }
${currentTheme.css}
</style>
</head>
<body>
${html}
</body>
</html>`;
    const blob = new Blob([fullHTML], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeDoc.title}.html`;
    a.click();
    URL.revokeObjectURL(url);
  }, [currentTheme, activeDoc]);

  // Tab键处理
  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key === "Tab") {
        e.preventDefault();
        if (!activeDoc) return;
        const textarea = e.currentTarget;
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        const newContent = activeDoc.content.substring(0, start) + "  " + activeDoc.content.substring(end);
        updateContent(newContent);
        setTimeout(() => {
          textarea.selectionStart = textarea.selectionEnd = start + 2;
        }, 0);
      }
      // Ctrl/Cmd + S 保存
      if ((e.metaKey || e.ctrlKey) && e.key === "s") {
        e.preventDefault();
      }
    },
    [activeDoc, updateContent]
  );

  const charCount = activeDoc?.content.length || 0;
  const lineCount = activeDoc?.content.split("\n").length || 0;

  if (!activeDoc) return null;

  const themeBgColor = currentTheme.id === "caramel-milk-tea" ? "#FAF7F2"
    : currentTheme.id === "fresh-green" ? "#f8faf5"
    : "#ffffff";

  return (
    <div className="h-screen flex flex-col bg-neutral-50">
      <ThemeStyleInjector css={currentTheme.css} />

      {/* ====== 顶部工具栏 ====== */}
      <header className="h-11 flex items-center justify-between px-3 border-b border-neutral-200 bg-white shrink-0">
        {/* 左侧：侧边栏切换 + 文档名 */}
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger>
              <Button variant="ghost" size="icon-xs" onClick={() => setShowSidebar(!showSidebar)}>
                {showSidebar ? <PanelLeftClose className="w-4 h-4" /> : <PanelLeft className="w-4 h-4" />}
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom">{showSidebar ? "收起侧栏" : "展开侧栏"}</TooltipContent>
          </Tooltip>

          <span className="text-sm font-medium text-neutral-800 truncate max-w-48">
            {activeDoc.title}
          </span>
          <span className="text-xs text-neutral-400 hidden sm:inline">
            {charCount} 字 · {lineCount} 行
          </span>
        </div>

        {/* 右侧：主题 + 导出 */}
        <div className="flex items-center gap-1.5">
          <Select value={currentTheme.id} onValueChange={updateTheme}>
            <SelectTrigger className="w-28 h-7 text-xs">
              <Palette className="w-3 h-3 mr-1 opacity-50" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {builtInThemes.map((theme) => (
                <SelectItem key={theme.id} value={theme.id}>
                  {theme.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <DropdownMenu>
            <DropdownMenuTrigger>
              <Button variant="outline" size="xs" className="gap-1">
                <Download className="w-3 h-3" />
                导出
                <ChevronDown className="w-3 h-3 opacity-50" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={copyToWechat}>
                {copied === "wechat" ? <Check className="w-3.5 h-3.5 text-green-500 mr-2" /> : <Copy className="w-3.5 h-3.5 mr-2" />}
                {copied === "wechat" ? "已复制" : "复制到公众号"}
              </DropdownMenuItem>
              <DropdownMenuItem onClick={copyMarkdown}>
                {copied === "md" ? <Check className="w-3.5 h-3.5 text-green-500 mr-2" /> : <FileText className="w-3.5 h-3.5 mr-2" />}
                {copied === "md" ? "已复制" : "复制 Markdown"}
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={exportHTML}>
                <FileCode className="w-3.5 h-3.5 mr-2" />
                导出 HTML 文件
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* ====== 主体区域 ====== */}
      <div className="flex flex-1 overflow-hidden">
        {/* 左侧边栏：文档列表 */}
        {showSidebar && (
          <div className="w-52 flex flex-col border-r border-neutral-200 bg-white shrink-0">
            <div className="h-8 flex items-center justify-between px-3 border-b border-neutral-100">
              <span className="text-xs text-neutral-400">文档列表</span>
              <Button variant="ghost" size="icon-xs" onClick={handleCreateDoc}>
                <Plus className="w-3.5 h-3.5" />
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto">
              {docs.map((doc) => (
                <div
                  key={doc.id}
                  className={`group flex items-center justify-between px-3 py-2 cursor-pointer border-b border-neutral-50 transition-colors ${
                    doc.id === activeDoc.id
                      ? "bg-neutral-100 border-l-2 border-l-amber-600"
                      : "hover:bg-neutral-50"
                  }`}
                  onClick={() => switchDoc(doc)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="text-xs font-medium text-neutral-700 truncate">
                      {doc.title}
                    </div>
                    <div className="text-[10px] text-neutral-400 mt-0.5">
                      {new Date(doc.updatedAt).toLocaleDateString("zh-CN")}
                    </div>
                  </div>
                  {docs.length > 1 && (
                    <Button
                      variant="ghost"
                      size="icon-xs"
                      className="opacity-0 group-hover:opacity-100 shrink-0 ml-1"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDeleteDoc(doc.id);
                      }}
                    >
                      <Trash2 className="w-3 h-3 text-neutral-400 hover:text-red-400" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 编辑器 */}
        <div className="flex-1 flex">
          {/* Markdown 编辑器 */}
          <div className="w-1/2 flex flex-col border-r border-neutral-200 min-w-0">
            <div className="h-7 flex items-center px-3 bg-neutral-50 border-b border-neutral-100">
              <FileText className="w-3 h-3 text-neutral-400 mr-1.5" />
              <span className="text-[11px] text-neutral-400">Markdown</span>
            </div>
            <textarea
              ref={textareaRef}
              value={activeDoc.content}
              onChange={(e) => updateContent(e.target.value)}
              onKeyDown={handleKeyDown}
              className="flex-1 p-4 text-[13px] leading-relaxed text-neutral-800 bg-white resize-none outline-none font-mono"
              placeholder="在这里写 Markdown..."
              spellCheck={false}
            />
          </div>

          {/* 实时预览 */}
          <div className="w-1/2 flex flex-col min-w-0 relative">
            <div className="h-7 flex items-center justify-between px-3 bg-neutral-50 border-b border-neutral-100">
              <div className="flex items-center">
                <Settings2 className="w-3 h-3 text-neutral-400 mr-1.5" />
                <span className="text-[11px] text-neutral-400">预览</span>
              </div>
              <div className="flex items-center gap-2">
                <Tooltip>
                  <TooltipTrigger>
                    <Button variant="ghost" size="icon-xs" onClick={() => setShowThemePanel(!showThemePanel)}>
                      <Paintbrush className="w-3 h-3" />
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>调色板</TooltipContent>
                </Tooltip>
                <div className="flex items-center gap-1">
                  <div
                    className="w-2.5 h-2.5 rounded-full border border-neutral-300"
                    style={{
                      backgroundColor:
                        currentTheme.id === "caramel-milk-tea"
                          ? "#C4956A"
                          : currentTheme.id === "fresh-green"
                          ? "#8EC371"
                          : currentTheme.id === "wine-elegant"
                          ? "#AB1942"
                          : "#333",
                    }}
                  />
                  <span className="text-[11px] text-neutral-400">{currentTheme.name}</span>
                </div>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto" style={{ background: themeBgColor }}>
              <div
                ref={previewRef}
                className="preview-pane p-5"
                style={{ maxWidth: 680, margin: "0 auto" }}
                dangerouslySetInnerHTML={{ __html: renderMarkdown(activeDoc.content) }}
              />
            </div>
            {/* 主题编辑器面板 */}
            {showThemePanel && (
              <ThemeEditor
                theme={currentTheme}
                onThemeChange={handleCustomCSS}
                onClose={() => setShowThemePanel(false)}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

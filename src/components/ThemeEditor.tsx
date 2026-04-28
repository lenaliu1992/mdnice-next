"use client";

import { useState } from "react";
import { type Theme, builtInThemes } from "@/lib/themes";
import { Button } from "@/components/ui/button";
import { X, RotateCcw } from "lucide-react";

interface ThemeEditorProps {
  theme: Theme;
  onThemeChange: (css: string) => void;
  onClose: () => void;
}

interface ColorField {
  label: string;
  selectors: string[];
  property: string;
  defaultColor: string;
}

export function ThemeEditor({ theme, onThemeChange, onClose }: ThemeEditorProps) {
  // 从主题CSS中提取颜色
  const getColor = (selectors: string[], property: string, fallback: string): string => {
    const css = theme.css;
    for (const sel of selectors) {
      const regex = new RegExp(`${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{[^}]*${property}\\s*:\\s*([^;}]+)`, "i");
      const match = css.match(regex);
      if (match) return match[1].trim();
    }
    return fallback;
  };

  const colorFields: ColorField[] = [
    {
      label: "标题颜色",
      selectors: ["h1", "h2", "h3"],
      property: "color",
      defaultColor: "#3D3028",
    },
    {
      label: "正文字色",
      selectors: ["p"],
      property: "color",
      defaultColor: "#3D3028",
    },
    {
      label: "强调色",
      selectors: ["strong"],
      property: "color",
      defaultColor: "#C4956A",
    },
    {
      label: "引用块颜色",
      selectors: ["blockquote"],
      property: "border-left",
      defaultColor: "#C4956A",
    },
    {
      label: "引用块背景",
      selectors: ["blockquote"],
      property: "background",
      defaultColor: "rgba(196, 149, 106, 0.06)",
    },
    {
      label: "链接色",
      selectors: ["a"],
      property: "color",
      defaultColor: "#C4956A",
    },
    {
      label: "代码背景",
      selectors: ["code"],
      property: "background",
      defaultColor: "rgba(196, 149, 106, 0.1)",
    },
    {
      label: "分割线色",
      selectors: ["hr"],
      property: "background",
      defaultColor: "#E8DDD3",
    },
  ];

  const [colors, setColors] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const field of colorFields) {
      initial[field.label] = getColor(field.selectors, field.property, field.defaultColor);
    }
    return initial;
  });

  const updateColor = (label: string, newColor: string) => {
    const updated = { ...colors, [label]: newColor };
    setColors(updated);
    applyColors(updated);
  };

  const applyColors = (c: Record<string, string>) => {
    let css = theme.css;
    for (const field of colorFields) {
      const val = c[field.label];
      for (const sel of field.selectors) {
        if (field.property === "border-left") {
          // 替换 border-left: 3px solid #xxx
          css = css.replace(
            new RegExp(`(${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{[^}]*border-left:)\\s*[^;]+`, "i"),
            `$1 3px solid ${val}`
          );
        } else {
          css = css.replace(
            new RegExp(`(${sel.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\s*\\{[^}]*${field.property})\\s*:[^;]+`, "i"),
            `$1: ${val}`
          );
        }
      }
    }
    onThemeChange(css);
  };

  const resetColors = () => {
    const original = builtInThemes.find((t) => t.id === theme.id);
    if (original) {
      onThemeChange(original.css);
      const initial: Record<string, string> = {};
      for (const field of colorFields) {
        initial[field.label] = getColor(field.selectors, field.property, field.defaultColor);
      }
      setColors(initial);
    }
  };

  return (
    <div className="absolute right-0 top-0 w-64 h-full bg-white border-l border-neutral-200 shadow-lg z-50 flex flex-col">
      <div className="h-9 flex items-center justify-between px-3 border-b border-neutral-100 bg-neutral-50">
        <span className="text-xs font-medium text-neutral-600">主题调色板</span>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon-xs" onClick={resetColors}>
            <RotateCcw className="w-3 h-3" />
          </Button>
          <Button variant="ghost" size="icon-xs" onClick={onClose}>
            <X className="w-3 h-3" />
          </Button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-3 space-y-3">
        {colorFields.map((field) => (
          <div key={field.label} className="flex items-center justify-between">
            <span className="text-xs text-neutral-600">{field.label}</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] text-neutral-400 font-mono">
                {colors[field.label]?.replace(/rgba?\([^)]+\)/, "...") || field.defaultColor}
              </span>
              <input
                type="color"
                value={
                  colors[field.label]?.startsWith("#")
                    ? colors[field.label]
                    : field.defaultColor.startsWith("#")
                    ? field.defaultColor
                    : "#C4956A"
                }
                onChange={(e) => updateColor(field.label, e.target.value)}
                className="w-6 h-6 rounded border border-neutral-200 cursor-pointer p-0"
              />
            </div>
          </div>
        ))}
      </div>
      <div className="p-3 border-t border-neutral-100">
        <p className="text-[10px] text-neutral-400 text-center">
          修改即时生效，刷新页面恢复默认
        </p>
      </div>
    </div>
  );
}

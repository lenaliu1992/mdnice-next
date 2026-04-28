"use client";

import { useEffect } from "react";

interface ThemeStyleInjectorProps {
  css: string;
}

export function ThemeStyleInjector({ css }: ThemeStyleInjectorProps) {
  useEffect(() => {
    const styleId = "theme-dynamic-style";
    let el = document.getElementById(styleId) as HTMLStyleElement | null;
    if (!el) {
      el = document.createElement("style");
      el.id = styleId;
      document.head.appendChild(el);
    }
    el.textContent = `.preview-pane { ${css} }`;
    return () => {
      // 不要移除，保留给下次用
    };
  }, [css]);

  return null;
}

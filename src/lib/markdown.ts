import MarkdownIt from "markdown-it";
import hljs from "highlight.js";

// 初始化 markdown-it
const md: MarkdownIt = new MarkdownIt({
  html: true,
  linkify: true,
  typographer: true,
  breaks: true,
  highlight: function (str: string, lang: string): string {
    if (lang && hljs.getLanguage(lang)) {
      try {
        return `<pre class="hljs"><code>${hljs.highlight(str, { language: lang }).value}</code></pre>`;
      } catch (_) {
        // fallback
      }
    }
    return `<pre class="hljs"><code>${md.utils.escapeHtml(str)}</code></pre>`;
  },
});

// 自定义规则：让链接在微信中可点击
md.renderer.rules.link_open = (tokens: any, idx: number, options: any, _env: any, self: any) => {
  tokens[idx].attrSet("target", "_blank");
  return self.renderToken(tokens, idx, options);
};

// 图片居中
md.renderer.rules.image = (tokens: any, idx: number) => {
  const token = tokens[idx];
  const src = token.attrGet("src") || "";
  const alt = token.content || "";
  return `<figure style="text-align:center;margin:1em 0"><img src="${src}" alt="${alt}" style="max-width:100%;border-radius:4px"/><figcaption style="font-size:0.85em;color:#999;margin-top:0.3em">${alt}</figcaption></figure>`;
};

export function renderMarkdown(content: string): string {
  return md.render(content);
}

// 将渲染后的HTML内联CSS（用于微信公众号复制）
export function renderWithTheme(content: string, themeCSS: string): string {
  const html = md.render(content);
  return `<section style="max-width:100%;box-sizing:border-box;word-wrap:break-word;font-size:16px;color:#333;line-height:1.8;"><style>${themeCSS}</style>${html}</section>`;
}

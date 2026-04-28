export interface Doc {
  id: string;
  title: string;
  content: string;
  themeId: string;
  updatedAt: number;
}

const STORAGE_KEY = "mdnice-docs";
const ACTIVE_KEY = "mdnice-active-doc";

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 7);
}

function extractTitle(content: string): string {
  const firstLine = content.split("\n").find((l) => l.trim().length > 0) || "";
  const title = firstLine.replace(/^#+\s*/, "").trim();
  return title.substring(0, 30) || "未命名文档";
}

export function getAllDocs(): Doc[] {
  if (typeof window === "undefined") return [];
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    // 首次使用，创建默认文档
    const defaultDoc = createDoc(getDefaultContent());
    return [defaultDoc];
  }
  try {
    return JSON.parse(raw) as Doc[];
  } catch {
    return [createDoc(getDefaultContent())];
  }
}

export function getDoc(id: string): Doc | undefined {
  return getAllDocs().find((d) => d.id === id);
}

export function saveDoc(doc: Doc): void {
  const docs = getAllDocs();
  const idx = docs.findIndex((d) => d.id === doc.id);
  if (idx >= 0) {
    docs[idx] = doc;
  } else {
    docs.unshift(doc);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
}

export function createDoc(content?: string): Doc {
  const c = content || "";
  const doc: Doc = {
    id: generateId(),
    title: extractTitle(c),
    content: c,
    themeId: "caramel-milk-tea",
    updatedAt: Date.now(),
  };
  const docs = getAllDocs();
  docs.unshift(doc);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  return doc;
}

export function deleteDoc(id: string): Doc[] {
  let docs = getAllDocs();
  docs = docs.filter((d) => d.id !== id);
  if (docs.length === 0) {
    docs = [createDoc(getDefaultContent())];
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(docs));
  return docs;
}

export function getActiveDocId(): string | null {
  if (typeof window === "undefined") return null;
  return localStorage.getItem(ACTIVE_KEY);
}

export function setActiveDocId(id: string): void {
  localStorage.setItem(ACTIVE_KEY, id);
}

function getDefaultContent(): string {
  return `# 在这里开始写作

这是一个 **Markdown** 编辑器，专为微信公众号排版设计。

> 写完之后，点击右上角「复制到公众号」按钮，直接粘贴到微信编辑器即可。

---

## 支持的语法

- **粗体**、*斜体*、~~删除线~~
- 引用块、有序列表、无序列表
- 标题层级 h1 ~ h4
- 分割线
- [链接](https://example.com)

---

### 试试切换主题

右上角可以切换不同配色方案。选择最适合你品牌风格的主题。
`;
}

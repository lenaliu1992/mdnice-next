export interface Theme {
  id: string;
  name: string;
  css: string;
  builtIn?: boolean;
}

// 静小静焦糖奶茶主题
const caramelMilkTea: Theme = {
  id: "caramel-milk-tea",
  name: "焦糖奶茶",
  builtIn: true,
  css: `
/* 焦糖奶茶莫兰迪 - 静小静专属 */
/* 背景: #FAF7F2  主文字: #3D3028  强调: #C4956A  分割: #E8DDD3  浅字: #B8A99A */

h1 {
  font-size: 24px;
  font-weight: 700;
  color: #3D3028;
  text-align: center;
  margin: 1.5em 0 0.8em;
  line-height: 1.4;
}

h2 {
  font-size: 20px;
  font-weight: 700;
  color: #3D3028;
  text-align: center;
  margin: 1.8em 0 0.6em;
  padding-bottom: 0.4em;
  border-bottom: 1px solid #E8DDD3;
}

h3 {
  font-size: 17px;
  font-weight: 600;
  color: #3D3028;
  margin: 1.5em 0 0.5em;
  padding-left: 10px;
  border-left: 3px solid #C4956A;
}

h4 {
  font-size: 16px;
  font-weight: 600;
  color: #8B7E74;
  margin: 1.2em 0 0.4em;
}

p {
  color: #3D3028;
  line-height: 2;
  margin: 0.8em 0;
  font-size: 15px;
}

strong {
  color: #C4956A;
  font-weight: 600;
}

em {
  color: #8B7E74;
  font-style: italic;
}

a {
  color: #C4956A;
  text-decoration: none;
  border-bottom: 1px solid #E8DDD3;
}

blockquote {
  border-left: 3px solid #C4956A;
  background: rgba(196, 149, 106, 0.06);
  padding: 12px 16px;
  margin: 1em 0;
  color: #8B7E74;
  font-size: 14px;
  border-radius: 0 8px 8px 0;
}

blockquote p {
  color: #8B7E74;
  margin: 0.3em 0;
}

hr {
  border: none;
  height: 1px;
  background: linear-gradient(to right, transparent, #E8DDD3, transparent);
  margin: 2em 0;
}

ul, ol {
  color: #3D3028;
  padding-left: 1.5em;
  margin: 0.8em 0;
}

li {
  line-height: 1.9;
  margin: 0.3em 0;
  font-size: 15px;
}

code {
  background: rgba(196, 149, 106, 0.1);
  color: #C4956A;
  padding: 2px 6px;
  border-radius: 3px;
  font-size: 14px;
  font-family: "JetBrains Mono", "Fira Code", monospace;
}

pre {
  background: #2d2926;
  border-radius: 8px;
  padding: 16px;
  overflow-x: auto;
  margin: 1em 0;
}

pre code {
  background: none;
  color: #e8ddd3;
  padding: 0;
}

table {
  width: 100%;
  border-collapse: collapse;
  margin: 1em 0;
  font-size: 14px;
}

th {
  background: rgba(196, 149, 106, 0.1);
  color: #3D3028;
  font-weight: 600;
  padding: 10px 12px;
  border: 1px solid #E8DDD3;
  text-align: left;
}

td {
  padding: 10px 12px;
  border: 1px solid #E8DDD3;
  color: #3D3028;
}

img {
  max-width: 100%;
  border-radius: 6px;
  margin: 0.5em auto;
  display: block;
}

figure {
  margin: 1em 0;
  text-align: center;
}

figcaption {
  font-size: 12px;
  color: #B8A99A;
  margin-top: 0.3em;
}

del {
  color: #B8A99A;
}

/* 微信公众号特殊元素 */
.section {
  margin: 0;
  padding: 0;
}
`.trim(),
};

// 简约白主题
const minimalWhite: Theme = {
  id: "minimal-white",
  name: "简约白",
  builtIn: true,
  css: `
h1 { font-size: 24px; font-weight: 700; color: #1a1a1a; text-align: center; margin: 1.5em 0 0.8em; }
h2 { font-size: 20px; font-weight: 600; color: #1a1a1a; margin: 1.5em 0 0.6em; padding-bottom: 0.3em; border-bottom: 2px solid #333; }
h3 { font-size: 17px; font-weight: 600; color: #333; margin: 1.2em 0 0.4em; }
p { color: #333; line-height: 2; margin: 0.8em 0; font-size: 15px; }
strong { color: #1a1a1a; font-weight: 700; }
em { color: #666; }
a { color: #1a1a1a; text-decoration: underline; }
blockquote { border-left: 3px solid #333; padding: 10px 16px; margin: 1em 0; color: #666; font-size: 14px; }
blockquote p { color: #666; }
hr { border: none; height: 1px; background: #ddd; margin: 2em 0; }
ul, ol { color: #333; padding-left: 1.5em; margin: 0.8em 0; }
li { line-height: 1.9; margin: 0.3em 0; font-size: 15px; }
code { background: #f5f5f5; color: #c7254e; padding: 2px 6px; border-radius: 3px; font-size: 14px; }
pre { background: #f5f5f5; border-radius: 4px; padding: 16px; overflow-x: auto; margin: 1em 0; }
pre code { background: none; color: #333; padding: 0; }
table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 14px; }
th { background: #f5f5f5; font-weight: 600; padding: 10px 12px; border: 1px solid #ddd; text-align: left; }
td { padding: 10px 12px; border: 1px solid #ddd; }
img { max-width: 100%; border-radius: 4px; }
figure { margin: 1em 0; text-align: center; }
figcaption { font-size: 12px; color: #999; }
del { color: #999; }
`.trim(),
};

// 清新绿主题
const freshGreen: Theme = {
  id: "fresh-green",
  name: "清新绿",
  builtIn: true,
  css: `
h1 { font-size: 24px; font-weight: 700; color: #2c3e2d; text-align: center; margin: 1.5em 0 0.8em; }
h2 { font-size: 20px; font-weight: 600; color: #2c3e2d; margin: 1.5em 0 0.6em; padding-bottom: 0.3em; border-bottom: 2px solid #8EC371; }
h3 { font-size: 17px; font-weight: 600; color: #2c3e2d; margin: 1.2em 0 0.4em; padding-left: 10px; border-left: 3px solid #8EC371; }
p { color: #2c3e2d; line-height: 2; margin: 0.8em 0; font-size: 15px; }
strong { color: #5a8f3c; font-weight: 600; }
em { color: #6b8f6b; }
a { color: #5a8f3c; text-decoration: none; }
blockquote { border-left: 3px solid #8EC371; background: rgba(142,195,113,0.08); padding: 12px 16px; margin: 1em 0; color: #5a7a5a; font-size: 14px; border-radius: 0 6px 6px 0; }
blockquote p { color: #5a7a5a; }
hr { border: none; height: 1px; background: linear-gradient(to right, transparent, #8EC371, transparent); margin: 2em 0; }
ul, ol { color: #2c3e2d; padding-left: 1.5em; margin: 0.8em 0; }
li { line-height: 1.9; margin: 0.3em 0; font-size: 15px; }
code { background: rgba(142,195,113,0.1); color: #5a8f3c; padding: 2px 6px; border-radius: 3px; font-size: 14px; }
pre { background: #f4f8f1; border-radius: 6px; padding: 16px; overflow-x: auto; margin: 1em 0; }
pre code { background: none; color: #2c3e2d; padding: 0; }
table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 14px; }
th { background: rgba(142,195,113,0.1); font-weight: 600; padding: 10px 12px; border: 1px solid #c8dcc0; text-align: left; }
td { padding: 10px 12px; border: 1px solid #c8dcc0; }
img { max-width: 100%; border-radius: 6px; }
figure { margin: 1em 0; text-align: center; }
figcaption { font-size: 12px; color: #8aaa7a; }
del { color: #aaa; }
`.trim(),
};

// 酒红典雅主题
const wineElegant: Theme = {
  id: "wine-elegant",
  name: "酒红典雅",
  builtIn: true,
  css: `
h1 { font-size: 24px; font-weight: 700; color: #3d1a24; text-align: center; margin: 1.5em 0 0.8em; }
h2 { font-size: 20px; font-weight: 600; color: #3d1a24; margin: 1.5em 0 0.6em; padding-bottom: 0.3em; border-bottom: 2px solid #AB1942; }
h3 { font-size: 17px; font-weight: 600; color: #3d1a24; margin: 1.2em 0 0.4em; padding-left: 10px; border-left: 3px solid #AB1942; }
p { color: #3d3035; line-height: 2; margin: 0.8em 0; font-size: 15px; }
strong { color: #AB1942; font-weight: 600; }
em { color: #8b6070; }
a { color: #AB1942; text-decoration: none; }
blockquote { border-left: 3px solid #AB1942; background: rgba(171,25,66,0.04); padding: 12px 16px; margin: 1em 0; color: #8b6070; font-size: 14px; border-radius: 0 6px 6px 0; }
blockquote p { color: #8b6070; }
hr { border: none; height: 1px; background: linear-gradient(to right, transparent, #AB1942, transparent); margin: 2em 0; }
ul, ol { color: #3d3035; padding-left: 1.5em; margin: 0.8em 0; }
li { line-height: 1.9; margin: 0.3em 0; font-size: 15px; }
code { background: rgba(171,25,66,0.06); color: #AB1942; padding: 2px 6px; border-radius: 3px; font-size: 14px; }
pre { background: #faf5f6; border-radius: 6px; padding: 16px; overflow-x: auto; margin: 1em 0; }
pre code { background: none; color: #3d1a24; padding: 0; }
table { width: 100%; border-collapse: collapse; margin: 1em 0; font-size: 14px; }
th { background: rgba(171,25,66,0.06); font-weight: 600; padding: 10px 12px; border: 1px solid #e0c8cc; text-align: left; }
td { padding: 10px 12px; border: 1px solid #e0c8cc; }
img { max-width: 100%; border-radius: 6px; }
figure { margin: 1em 0; text-align: center; }
figcaption { font-size: 12px; color: #b8a0a6; }
del { color: #b8a0a6; }
`.trim(),
};

export const builtInThemes: Theme[] = [
  caramelMilkTea,
  minimalWhite,
  freshGreen,
  wineElegant,
];

export function getThemeById(id: string): Theme | undefined {
  return builtInThemes.find((t) => t.id === id);
}

export const defaultContent = `# 五一不远游？静小静备好了5道拿手菜，每天为你省20

> 五一小长假，连放5天，是不是又在纠结每天吃什么？

去外地怕人挤人，在家又不想天天围着灶台转。

别愁，来静小静吧。这个假期，我们把菜单替你安排好了——**5天假期，每天一道招牌拿手菜，立减20元**。

不弄复杂套路，就实实在在地请你和家人吃顿热乎饭。

---

### 📅 活动时间：5月1日 — 5月5日

---

## 五天五道，每一口都是现炒的烟火气

---

### 🦞 5月1日｜秘制小龙虾

十三香慢炒入味，虾壳一剥就开，汤汁拌面绝了。

> 原价 ~~138~~ → **假期尝鲜价 118**

---

### 🦆 5月2日｜麻辣干锅鸭头

麻辣鲜香、越啃越上瘾，朋友聚会必备的下酒菜。

> 原价 ~~78~~ → **假期尝鲜价 58**

---

### 🎁 每天前30桌，再送一份开胃小礼

假期来串门的前30桌顾客，我们额外送一份**现拌小凉菜**或**解暑饮料**。东西不多，是静小静的一点心意。

---

> 这个假期，别太劳累。
>
> 用心烹饪每一道菜，
>
> 让一顿饭的温度治愈生活。

**我们店里见。**
`;

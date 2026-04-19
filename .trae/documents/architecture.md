## 1. 架构设计
```mermaid
graph TD
    A["用户浏览器"] --> B["React 前端 (Vite)"]
    B -->|"路由"| C["react-router-dom"]
    C --> D["首页 (Home)"]
    C --> E["教程页 (Tutorials)"]
    E --> F["解析 Markdown (react-markdown)"]
    F -->|"动态引入"| G["本地 /public/posts 或直接通过 vite plugin md 导入"]
```

## 2. 技术说明
- 前端框架: React@18 + tailwindcss@3 + vite
- 路由: react-router-dom@6
- 初始化工具: vite-init
- Markdown 解析: react-markdown + remark-gfm + rehype-highlight (用于代码高亮) + tailwindcss/typography (官方排版插件)
- 图标: lucide-react

## 3. 路由定义
| 路由 | 用途 |
|-------|---------|
| `/` | 网站首页，展示分类路径 |
| `/tutorials/:category` | 教程分类列表，如 `/tutorials/beginner` |
| `/post/:id` | 教程详情阅读页，加载指定的 markdown |

## 4. 接口定义 (无后端)
项目为纯静态应用，通过 `fetch('/posts/xyz.md')` 读取 public 文件夹下的 markdown 文档并进行渲染，方便作者本地通过 Markdown 更新。

## 5. 服务端架构图
由于为纯前端静态文档网站，无后端服务端架构。

## 6. 数据模型
### 6.1 数据模型定义
```mermaid
erDiagram
    CATEGORY ||--o{ POST : contains
    CATEGORY {
        string id PK "分类标识"
        string title "分类名称"
        string description "分类描述"
    }
    POST {
        string id PK "文章标识 (如文件名)"
        string categoryId FK "所属分类"
        string title "文章标题"
        string date "发布日期"
        string content "Markdown正文"
    }
```

### 6.2 数据定义 (本地静态配置)
在 `/src/data/config.ts` 维护站点配置和文章列表结构。

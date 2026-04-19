export interface Category {
  id: string;
  title: string;
  description: string;
  icon?: string;
}

export interface Post {
  id: string;
  categoryId: string;
  title: string;
  date: string;
  description?: string;
}

export const siteConfig = {
  title: "AI 教程网站",
  description: "从入门到应用，助你全面掌握人工智能技术",
  categories: [
    {
      id: "beginner",
      title: "普通人学 AI",
      description: "零基础入门，了解 AI 的基本概念和日常使用技巧。",
      icon: "Lightbulb",
    },
    {
      id: "applications",
      title: "应用 AI",
      description: "将 AI 融入工作流，提升效率的实用指南。",
      icon: "Rocket",
    },
    {
      id: "engineer",
      title: "转型 AI 工程师",
      description: "面向程序员，系统学习机器学习、深度学习及大模型开发。",
      icon: "Code",
    },
  ] as Category[],
  posts: [
    {
      id: "what-is-ai",
      categoryId: "beginner",
      title: "什么是人工智能？",
      date: "2024-05-01",
      description: "简单易懂的 AI 概念科普，带你揭开 AI 的神秘面纱。",
    },
    {
      id: "chatgpt-prompt-guide",
      categoryId: "beginner",
      title: "ChatGPT 提示词完全指南",
      date: "2024-05-05",
      description: "学会如何向 AI 提问，获取你想要的答案。",
    },
    {
      id: "ai-in-marketing",
      categoryId: "applications",
      title: "AI 在营销中的应用",
      date: "2024-05-10",
      description: "如何使用 AI 工具自动生成营销文案和图片。",
    },
    {
      id: "python-for-ai",
      categoryId: "engineer",
      title: "AI 工程师的 Python 必修课",
      date: "2024-05-15",
      description: "掌握 Numpy, Pandas, 和基础的机器学习库。",
    },
    {
      id: "transformers-intro",
      categoryId: "engineer",
      title: "深入理解 Transformers",
      date: "2024-05-20",
      description: "从 Attention 机制到大模型底层的原理剖析。",
    }
  ] as Post[],
};

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import OpenAI from 'openai';
import dotenv from 'dotenv';

// Configure dotenv to read from .env file
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Ensure OPENAI_API_KEY is set in your environment variables or .env file
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  // If you are using DeepSeek or other OpenAI-compatible APIs, uncomment and modify the baseURL:
  // baseURL: 'https://api.deepseek.com/v1',
});

const CATEGORIES = [
  { id: 'beginner', title: '普通人学 AI', desc: '零基础入门，了解 AI 的基本概念和日常使用技巧。' },
  { id: 'applications', title: '应用 AI', desc: '将 AI 融入工作流，提升效率的实用指南。' },
  { id: 'engineer', title: '转型 AI 工程师', desc: '面向程序员，系统学习机器学习、深度学习及大模型开发。' }
];

async function generatePost() {
  console.log('Starting automated post generation...');
  
  // 1. Randomly select a category for today's post
  const targetCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  console.log(`Selected category: ${targetCategory.title} (${targetCategory.id})`);

  // 2. Ask AI to generate an article idea
  const ideaPrompt = `
    你是一个专栏作家，负责为一个AI教程网站撰写文章。
    目标读者分类是：${targetCategory.title} (${targetCategory.desc})。
    请构思一篇引人入胜的教程文章，要求：
    1. 标题必须吸引人，不要太长。
    2. 返回格式必须严格是一个 JSON，包含 title（标题）, id（用于生成文件名的英文短横线连接短语）, description（一句简短的文章介绍）。
    例如：{"title": "用 AI 提升 10 倍工作效率", "id": "boost-efficiency-with-ai", "description": "教你如何使用 ChatGPT 和自动化工具解放双手。"}
  `;

  console.log('Generating post idea...');
  const ideaResponse = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo', // or 'gpt-4o', 'deepseek-chat', etc.
    messages: [{ role: 'user', content: ideaPrompt }],
    response_format: { type: "json_object" }
  });

  let ideaContent = ideaResponse.choices[0].message.content || '{}';
  // Strip markdown code blocks if the model wrapped the JSON
  ideaContent = ideaContent.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
  const idea = JSON.parse(ideaContent);
  console.log('Idea generated:', idea);

  if (!idea.title || !idea.id || !idea.description) {
    throw new Error('Failed to generate valid post idea');
  }

  // 3. Ask AI to write the full article content in Markdown
  const contentPrompt = `
    你是一位资深的 AI 工程师和技术专栏作家。请基于以下信息撰写一篇长篇 Markdown 教程文章：
    标题：${idea.title}
    目标读者：${targetCategory.title} (${targetCategory.desc})
    
    要求：
    1. 语言风格要美观、简洁、耐看，适合长时间阅读，带有科技感和极客风。
    2. 必须包含一级标题 (# ${idea.title})，和多个二级 (##)、三级 (###) 标题。
    3. 如果有代码示例，请使用代码块并注明语言（如 \`\`\`python）。
    4. 尽量使用列表、引用等 Markdown 格式丰富排版。
    5. 字数不少于 1000 字。
    6. 直接输出 Markdown 正文，不要包含任何前后多余的寒暄或解释。
  `;

  console.log('Generating post content (this might take a while)...');
  const contentResponse = await openai.chat.completions.create({
    model: 'gpt-3.5-turbo',
    messages: [{ role: 'user', content: contentPrompt }],
  });

  const markdownContent = contentResponse.choices[0].message.content;
  
  if (!markdownContent) {
    throw new Error('Failed to generate post content');
  }

  // 4. Save the Markdown file
  const today = new Date().toISOString().split('T')[0];
  const postDir = path.join(__dirname, '..', 'public', 'posts', targetCategory.id);
  const postPath = path.join(postDir, `${idea.id}.md`);
  
  // Ensure directory exists
  if (!fs.existsSync(postDir)) {
    fs.mkdirSync(postDir, { recursive: true });
  }
  
  fs.writeFileSync(postPath, markdownContent, 'utf-8');
  console.log(`Saved Markdown file to: ${postPath}`);

  // 5. Update src/data/config.ts
  console.log('Updating config.ts...');
  const configPath = path.join(__dirname, '..', 'src', 'data', 'config.ts');
  let configContent = fs.readFileSync(configPath, 'utf-8');

  // Find the end of the posts array
  const postsEndIndex = configContent.lastIndexOf('] as Post[],');
  if (postsEndIndex === -1) {
    throw new Error('Could not find the end of the posts array in config.ts');
  }

  // Create the new post entry string
  const newPostEntry = `    {
      id: "${idea.id}",
      categoryId: "${targetCategory.id}",
      title: "${idea.title}",
      date: "${today}",
      description: "${idea.description}",
    },
`;

  // Insert the new post before the last item (or add a comma logic)
  // Let's find the last closing brace in the posts array
  const lastBraceIndex = configContent.lastIndexOf('}', postsEndIndex);
  
  if (lastBraceIndex !== -1) {
    // Check if there's a comma after the last brace
    const hasComma = configContent.substring(lastBraceIndex + 1, postsEndIndex).includes(',');
    
    let insertionStr = '';
    if (!hasComma) {
      insertionStr = ',\n';
    }
    insertionStr += newPostEntry;

    configContent = 
      configContent.substring(0, lastBraceIndex + 1) + 
      insertionStr + 
      configContent.substring(lastBraceIndex + 1);
      
    fs.writeFileSync(configPath, configContent, 'utf-8');
    console.log('Successfully updated config.ts');
  } else {
    console.log('Warning: Could not inject into config.ts automatically. Please check the file structure.');
  }

  console.log('Automated generation complete! 🎉');
}

generatePost().catch(console.error);

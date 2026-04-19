import { useEffect, useState } from "react";
import { useParams, Link, Navigate } from "react-router-dom";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import { siteConfig } from "../data/config";
import { ArrowLeft, ArrowRight, Loader2, List, Calendar, LayoutTemplate } from "lucide-react";
import { motion, useScroll, useSpring } from "framer-motion";
import 'highlight.js/styles/github-dark.css';

interface Heading {
  id: string;
  text: string;
  level: number;
}

export default function TutorialDetail() {
  const { id } = useParams<{ id: string }>();
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);
  const [headings, setHeadings] = useState<Heading[]>([]);
  const [activeId, setActiveId] = useState("");

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const post = siteConfig.posts.find(p => p.id === id);
  const category = post ? siteConfig.categories.find(c => c.id === post.categoryId) : null;

  useEffect(() => {
    if (!post) {
      setLoading(false);
      return;
    }

    const fetchPost = async () => {
      setLoading(true);
      try {
        const res = await fetch(`/posts/${post.categoryId}/${post.id}.md`);
        if (!res.ok) throw new Error("Post not found");
        const text = await res.text();
        setContent(text);
        
        // Simple regex to extract headings (H2 and H3)
        const headingRegex = /^(##|###)\s+(.+)$/gm;
        const extractedHeadings: Heading[] = [];
        let match;
        while ((match = headingRegex.exec(text)) !== null) {
          const level = match[1].length;
          const textContent = match[2].trim();
          const domId = textContent.toLowerCase().replace(/\s+/g, '-').replace(/[^\w\u4e00-\u9fa5-]/g, '');
          extractedHeadings.push({ id: domId, text: textContent, level });
        }
        setHeadings(extractedHeadings);
      } catch (err) {
        setContent("未能加载文章内容，可能尚未发布。");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [post]);

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = headings.map(h => document.getElementById(h.id));
      let currentId = "";
      for (const el of headingElements) {
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 100) {
          currentId = el.id;
        }
      }
      if (currentId) {
        setActiveId(currentId);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [headings]);

  if (!post || !category) {
    return <Navigate to="/" replace />;
  }

  const categoryPosts = siteConfig.posts.filter(p => p.categoryId === category.id);
  const currentIndex = categoryPosts.findIndex(p => p.id === post.id);
  const prevPost = currentIndex > 0 ? categoryPosts[currentIndex - 1] : null;
  const nextPost = currentIndex < categoryPosts.length - 1 ? categoryPosts[currentIndex + 1] : null;

  // Custom renderer for headings to add IDs
  const components = {
    h2: ({ node, ...props }: any) => {
      const id = String(props.children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w\u4e00-\u9fa5-]/g, '');
      return <h2 id={id} className="scroll-m-24" {...props} />;
    },
    h3: ({ node, ...props }: any) => {
      const id = String(props.children).toLowerCase().replace(/\s+/g, '-').replace(/[^\w\u4e00-\u9fa5-]/g, '');
      return <h3 id={id} className="scroll-m-24" {...props} />;
    }
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary to-blue-500 origin-left z-50"
        style={{ scaleX }}
      />
      <div className="flex-1 w-full relative z-10 flex flex-col md:flex-row max-w-screen-xl mx-auto px-4 md:px-8">
        
        {/* Main Content Area */}
        <div className="flex-1 min-w-0 md:pr-12 lg:pr-20">
          <div className="py-12 md:py-20">
            <motion.div 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 flex items-center space-x-2 text-sm font-medium text-muted-foreground/80"
            >
              <Link to="/" className="hover:text-primary transition-colors">首页</Link>
              <span>/</span>
              <Link to={`/tutorials/${category.id}`} className="hover:text-primary transition-colors">
                {category.title}
              </Link>
              <span>/</span>
              <span className="text-foreground/80 truncate max-w-[200px]">{post.title}</span>
            </motion.div>

            <article className="mb-24">
              <motion.header 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="mb-16 border-b border-border/40 pb-12"
              >
                <h1 className="text-4xl md:text-5xl lg:text-[3.5rem] font-serif font-bold tracking-tight mb-8 leading-[1.15] text-foreground/90 break-words">
                  {post.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-muted-foreground/80 text-sm font-medium">
                  <span className="flex items-center bg-muted/50 px-3 py-1 rounded-full">
                    <Calendar className="mr-2 h-4 w-4" />
                    <time dateTime={post.date}>{post.date}</time>
                  </span>
                  {post.description && (
                    <span className="flex items-center px-3 py-1 rounded-full bg-primary/5 text-primary/80 border border-primary/10">
                      <LayoutTemplate className="mr-2 h-4 w-4" />
                      <span className="line-clamp-1">{post.description}</span>
                    </span>
                  )}
                </div>
              </motion.header>

              {loading ? (
                <div className="flex justify-center py-32">
                  <Loader2 className="h-10 w-10 animate-spin text-primary/50" />
                </div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="prose dark:prose-invert prose-lg max-w-none"
                >
                  <ReactMarkdown 
                    remarkPlugins={[remarkGfm]} 
                    rehypePlugins={[rehypeHighlight]}
                    components={components}
                  >
                    {content}
                  </ReactMarkdown>
                </motion.div>
              )}
            </article>

            {/* Navigation Footer */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="border-t border-border/50 pt-12 flex flex-col md:flex-row gap-6 mb-20"
            >
              {prevPost ? (
                <Link 
                  to={`/post/${prevPost.id}`}
                  className="flex-1 group rounded-[2rem] border border-border/50 bg-background/40 backdrop-blur-sm p-8 transition-all duration-500 hover:shadow-glass hover:-translate-y-1 hover:bg-background/80 hover:border-primary/20"
                >
                  <div className="text-sm font-medium text-muted-foreground/60 mb-3 flex items-center">
                    <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" /> 上一篇
                  </div>
                  <div className="text-xl font-bold group-hover:text-primary transition-colors font-serif text-foreground/90">
                    {prevPost.title}
                  </div>
                </Link>
              ) : <div className="flex-1" />}

              {nextPost ? (
                <Link 
                  to={`/post/${nextPost.id}`}
                  className="flex-1 group rounded-[2rem] border border-border/50 bg-background/40 backdrop-blur-sm p-8 transition-all duration-500 hover:shadow-glass hover:-translate-y-1 hover:bg-background/80 hover:border-primary/20 text-right"
                >
                  <div className="text-sm font-medium text-muted-foreground/60 mb-3 flex items-center justify-end">
                    下一篇 <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="text-xl font-bold group-hover:text-primary transition-colors font-serif text-foreground/90">
                    {nextPost.title}
                  </div>
                </Link>
              ) : <div className="flex-1" />}
            </motion.div>
          </div>
        </div>

        {/* Table of Contents - Right Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0">
          <div className="sticky top-24 pt-12 h-[calc(100vh-6rem)] overflow-y-auto pb-12 scrollbar-hide">
            <div className="flex items-center text-sm font-bold mb-6 text-foreground/80 uppercase tracking-widest">
              <List className="w-4 h-4 mr-2 text-primary" />
              本页目录
            </div>
            {headings.length > 0 ? (
              <nav className="flex flex-col space-y-3 border-l-2 border-border/40 pl-4 text-[0.9rem] font-medium">
                {headings.map((h) => (
                  <a
                    key={h.id}
                    href={`#${h.id}`}
                    className={`block transition-all duration-300 truncate relative ${
                      h.level === 3 ? "pl-4 text-xs opacity-80" : ""
                    } ${
                      activeId === h.id 
                        ? "text-primary translate-x-1" 
                        : "text-muted-foreground/60 hover:text-foreground hover:translate-x-1"
                    }`}
                  >
                    {activeId === h.id && (
                      <span className="absolute -left-[21px] top-[0.4rem] w-1.5 h-1.5 rounded-full bg-primary" />
                    )}
                    {h.text}
                  </a>
                ))}
              </nav>
            ) : (
              <div className="text-sm text-muted-foreground/50 italic">
                暂无目录项
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

import { useParams, Link, Navigate } from "react-router-dom";
import { siteConfig } from "../data/config";
import { ArrowRight, BookOpen, Calendar } from "lucide-react";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  show: { opacity: 1, x: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function TutorialList() {
  const { categoryId } = useParams<{ categoryId: string }>();
  
  const category = siteConfig.categories.find(c => c.id === categoryId);
  const posts = siteConfig.posts.filter(p => p.categoryId === categoryId);

  if (!category) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="flex-1 w-full relative z-10 flex flex-col items-center">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full px-4 py-16 md:py-24"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary font-medium text-[0.85rem] px-3 py-1 rounded-full mb-6">
            <BookOpen className="w-4 h-4" />
            <span>教程分类</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight mb-6 text-foreground">
            {category.title}
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto">
            {category.description}
          </p>
        </div>
      </motion.div>

      <div className="flex-1 w-full max-w-4xl mx-auto px-4 pb-20">
        {posts.length > 0 ? (
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col space-y-6"
          >
            {posts.map((post) => (
              <motion.div 
                key={post.id}
                variants={itemVariants}
              >
                <Link 
                  to={`/post/${post.id}`}
                  className="group flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 bg-background border border-border/50 rounded-3xl transition-all duration-500 hover:shadow-glass-hover hover:-translate-y-1 hover:border-primary/20"
                >
                  <div className="flex-1 md:pr-8">
                    <h2 className="text-2xl md:text-3xl font-bold font-serif tracking-tight mb-3 text-foreground/90 group-hover:text-primary transition-colors">
                      {post.title}
                    </h2>
                    {post.description && (
                      <p className="text-[1.05rem] leading-relaxed text-muted-foreground/80 mb-4 max-w-2xl">
                        {post.description}
                      </p>
                    )}
                    <div className="flex items-center space-x-4 text-sm font-medium text-muted-foreground/60">
                      <span className="flex items-center bg-muted/50 px-3 py-1 rounded-full">
                        <Calendar className="mr-2 h-4 w-4 text-primary/70" />
                        {post.date}
                      </span>
                    </div>
                  </div>
                  
                  <div className="mt-6 md:mt-0 flex-shrink-0 self-start md:self-center">
                    <div className="h-14 w-14 flex items-center justify-center rounded-2xl bg-muted/50 text-muted-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500 group-hover:scale-110 group-hover:shadow-soft">
                      <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="py-24 px-4 text-center"
          >
            <div className="inline-flex flex-col items-center border border-dashed border-border/60 p-12 rounded-[2rem] bg-muted/20">
              <div className="h-16 w-16 bg-muted/50 rounded-2xl flex items-center justify-center mb-6 text-muted-foreground/50">
                <BookOpen className="h-8 w-8" />
              </div>
              <h2 className="text-2xl font-bold tracking-tight mb-2 text-foreground/80">内容正在努力编写中</h2>
              <p className="text-muted-foreground">请稍后回来查看更多精彩教程。</p>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

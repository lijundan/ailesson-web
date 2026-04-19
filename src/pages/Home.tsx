import { Link } from "react-router-dom";
import { siteConfig } from "../data/config";
import { Lightbulb, Rocket, Code, ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ElementType> = {
  Lightbulb,
  Rocket,
  Code,
};

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function Home() {
  return (
    <div className="flex-1 w-full relative z-10 flex flex-col items-center pb-20">
      {/* Hero Section */}
      <section className="w-full px-4 py-24 md:py-32 lg:py-40 relative flex flex-col items-center justify-center text-center">
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center space-x-2 rounded-full bg-primary/10 px-4 py-1.5 text-[0.85rem] font-medium text-primary ring-1 ring-inset ring-primary/20 mb-8 backdrop-blur-sm">
              <Sparkles className="h-4 w-4" />
              <span>开启你的 AI 探索之旅</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-[5rem] font-serif font-bold tracking-tight mb-8 leading-[1.1] text-foreground">
              掌握人工智能，<br />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">
                赋能你的未来。
              </span>
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-lg md:text-xl text-muted-foreground leading-relaxed max-w-[600px] mx-auto font-medium"
          >
            {siteConfig.description}
            <br className="hidden md:block" />
            <span className="opacity-80 font-normal">为您提供极简、沉浸、柔和的长阅读体验。</span>
          </motion.p>
        </div>
      </section>

      {/* Category Cards */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="w-full max-w-6xl px-4 grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8"
      >
        {siteConfig.categories.map((category) => {
          const Icon = category.icon ? iconMap[category.icon] || Lightbulb : Lightbulb;
          
          return (
            <motion.div key={category.id} variants={itemVariants} className="h-full">
              <Link 
                to={`/tutorials/${category.id}`}
                className="group relative flex flex-col h-full justify-between overflow-hidden rounded-[2rem] border border-border/50 bg-background/40 p-8 md:p-10 shadow-soft backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-glass-hover hover:bg-background/80 hover:border-primary/20"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-blue-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                
                <div className="relative z-10">
                  <div className="mb-8 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10 text-primary shadow-inner group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-500">
                    <Icon className="h-7 w-7" />
                  </div>
                  <h3 className="mb-4 text-2xl font-bold font-serif tracking-tight text-foreground/90 group-hover:text-foreground transition-colors">
                    {category.title}
                  </h3>
                  <p className="text-muted-foreground/80 leading-relaxed text-[0.95rem]">
                    {category.description}
                  </p>
                </div>
                
                <div className="relative z-10 mt-12 flex items-center text-sm font-semibold text-primary opacity-0 -translate-x-4 transition-all duration-500 group-hover:opacity-100 group-hover:translate-x-0">
                  开始学习 <ArrowRight className="ml-1.5 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          );
        })}
      </motion.section>
    </div>
  );
}

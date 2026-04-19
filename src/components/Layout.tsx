import { Link, Outlet } from "react-router-dom";
import { BookOpen } from "lucide-react";
import { siteConfig } from "../data/config";

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-background">
      {/* Soft glowing ambient background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-[-1]">
        <div className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full bg-primary/5 blur-[120px] opacity-70" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-blue-500/5 blur-[120px] opacity-70" />
      </div>

      {/* Header */}
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-background/70 border-b border-border/50">
        <div className="container flex h-16 max-w-screen-2xl items-center px-4 md:px-8 justify-between">
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="bg-gradient-to-br from-primary to-blue-600 p-2 rounded-xl text-white shadow-soft transition-all duration-300 group-hover:shadow-glass group-hover:scale-105">
              <BookOpen className="h-5 w-5" />
            </div>
            <span className="font-bold text-xl tracking-tight text-foreground/90 group-hover:text-foreground transition-colors">
              {siteConfig.title}
            </span>
          </Link>
          <nav className="hidden md:flex items-center space-x-8 text-[0.95rem] font-medium">
            {siteConfig.categories.map((category) => (
              <Link
                key={category.id}
                to={`/tutorials/${category.id}`}
                className="text-muted-foreground hover:text-primary transition-colors relative group py-2"
              >
                {category.title}
                <span className="absolute inset-x-0 bottom-0 h-0.5 bg-primary/30 scale-x-0 origin-left transition-transform duration-300 ease-out group-hover:scale-x-100 rounded-full" />
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col w-full max-w-screen-2xl mx-auto">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="py-10 md:px-8 border-t border-border/50 bg-background/50 backdrop-blur-sm mt-auto">
        <div className="container max-w-screen-2xl flex flex-col items-center justify-between gap-6 md:flex-row">
          <div className="flex items-center space-x-3 text-muted-foreground">
            <div className="bg-primary/10 p-1.5 rounded-lg text-primary">
              <BookOpen className="w-4 h-4" />
            </div>
            <span className="text-sm font-medium">Built for AI Learners. Beautiful, simple, and durable.</span>
          </div>
          <div className="flex flex-col items-center md:items-end gap-1">
            <p className="text-center text-sm text-muted-foreground/60">
              &copy; {new Date().getFullYear()} — {siteConfig.title}
            </p>
            <a 
              href="https://beian.miit.gov.cn/" 
              target="_blank" 
              rel="noreferrer"
              className="text-xs text-muted-foreground/40 hover:text-muted-foreground transition-colors"
            >
              沪ICP备2025126737号-1
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}

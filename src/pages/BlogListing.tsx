import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

export default function BlogListing() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section className="pt-32 pb-24 md:pb-32 min-h-screen">
      <div ref={ref} className={cn("max-w-7xl mx-auto px-6 transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
        <h1 className="font-display text-4xl md:text-6xl mb-2">Insights &amp; Strategy</h1>
        <p className="text-muted-foreground text-base md:text-lg mb-12 max-w-2xl">
          Performance marketing frameworks, growth tactics, and industry breakdowns.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogPosts.map((post) => (
            <Link
              key={post.slug}
              to={`/blog/${post.slug}`}
              className="liquid-glass rounded-2xl p-7 flex flex-col gap-4 hover:bg-white/5 transition-all duration-300 group"
            >
              <span className="inline-block self-start px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 text-orange-400 border border-orange-500/30">
                {post.category}
              </span>

              <h2 className="font-display text-xl text-white group-hover:text-orange-400 transition-colors leading-tight">
                {post.title}
              </h2>

              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between pt-2 border-t border-white/5">
                <div className="flex gap-3 text-xs text-muted-foreground">
                  <span>{post.readTime}</span>
                  <span>·</span>
                  <span>{post.date}</span>
                </div>
                <span className="text-sm text-orange-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                  Read <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

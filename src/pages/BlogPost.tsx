import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock, Calendar, User } from 'lucide-react';
import { blogPosts } from '@/data/blogPosts';
import { useEffect } from 'react';

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);
  const relatedPosts = blogPosts.filter((p) => p.slug !== slug).slice(0, 2);

  useEffect(() => {
    if (post) {
      document.title = post.seoTitle || `${post.title} | Akshay Resu`;

      const setMeta = (name: string, content: string) => {
        let el = document.querySelector(`meta[name="${name}"], meta[property="${name}"]`);
        if (!el) {
          el = document.createElement('meta');
          if (name.startsWith('og:')) {
            el.setAttribute('property', name);
          } else {
            el.setAttribute('name', name);
          }
          document.head.appendChild(el);
        }
        el.setAttribute('content', content);
      };

      setMeta('description', post.description);
      setMeta('og:title', post.seoTitle || post.title);
      setMeta('og:description', post.description);
      setMeta('og:type', 'article');
      setMeta('og:url', `${window.location.origin}/blog/${post.slug}`);

      if (post.keywords) {
        setMeta('keywords', post.keywords);
      }

      // Canonical link
      let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
      if (!canonical) {
        canonical = document.createElement('link');
        canonical.setAttribute('rel', 'canonical');
        document.head.appendChild(canonical);
      }
      canonical.setAttribute('href', `${window.location.origin}/blog/${post.slug}`);

      // JSON-LD structured data
      const jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: post.title,
        author: { '@type': 'Person', name: post.author, url: window.location.origin },
        datePublished: post.date,
        description: post.description,
        publisher: { '@type': 'Person', name: post.author },
        mainEntityOfPage: `${window.location.origin}/blog/${post.slug}`,
      };
      let scriptEl = document.querySelector('#blog-jsonld');
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.setAttribute('type', 'application/ld+json');
        scriptEl.setAttribute('id', 'blog-jsonld');
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify(jsonLd);
    }

    window.scrollTo(0, 0);

    return () => {
      document.title = 'Akshay Resu — Performance Marketer';
      // Clean up canonical
      const canonical = document.querySelector('link[rel="canonical"]');
      if (canonical) canonical.remove();
      // Clean up keywords
      const keywords = document.querySelector('meta[name="keywords"]');
      if (keywords) keywords.remove();
    };
  }, [post]);

  if (!post) {
    return (
      <div className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-4xl mb-4">Post Not Found</h1>
          <Link to="/blog" className="text-orange-400 hover:underline">
            ← Back to Blog
          </Link>
        </div>
      </div>
    );
  }

  // Enhanced markdown rendering with link support
  const renderContent = (md: string) => {
    const processInline = (text: string) => {
      return text
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-white">$1</strong>')
        .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" class="text-orange-400 hover:underline">$1</a>');
    };

    return md
      .split('\n')
      .map((line, i) => {
        const trimmed = line.trim();
        if (trimmed.startsWith('## '))
          return (
            <h2 key={i} className="font-display text-2xl mt-10 mb-4 text-white">
              {trimmed.slice(3)}
            </h2>
          );
        if (trimmed.startsWith('### '))
          return (
            <h3 key={i} className="font-display text-xl mt-8 mb-3 text-white">
              {trimmed.slice(4)}
            </h3>
          );
        if (trimmed.startsWith('- **') || trimmed.startsWith('- '))
          return (
            <li key={i} className="ml-4 mb-2 text-muted-foreground leading-relaxed list-disc">
              <span
                dangerouslySetInnerHTML={{
                  __html: processInline(trimmed.slice(2)),
                }}
              />
            </li>
          );
        if (trimmed.startsWith('| ')) {
          const cells = trimmed.split('|').filter(Boolean).map((c) => c.trim());
          if (cells.every((c) => c.match(/^[-]+$/))) return null;
          return (
            <div key={i} className="grid grid-cols-2 gap-4 border-b border-white/10 py-2">
              {cells.map((cell, j) => (
                <span key={j} className="text-sm text-muted-foreground">
                  {cell}
                </span>
              ))}
            </div>
          );
        }
        if (trimmed.match(/^\d+\./))
          return (
            <li key={i} className="ml-4 mb-2 text-muted-foreground leading-relaxed list-decimal">
              <span
                dangerouslySetInnerHTML={{
                  __html: processInline(trimmed.replace(/^\d+\.\s*/, '')),
                }}
              />
            </li>
          );
        if (trimmed === '') return <div key={i} className="h-2" />;
        return (
          <p key={i} className="text-muted-foreground leading-relaxed mb-3">
            <span
              dangerouslySetInnerHTML={{
                __html: processInline(trimmed),
              }}
            />
          </p>
        );
      })
      .filter(Boolean);
  };

  return (
    <article className="pt-32 pb-24 min-h-screen">
      <div className="max-w-3xl mx-auto px-6 animate-fade-rise">
        <Link
          to="/blog"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 text-orange-400 border border-orange-500/30 mb-4">
          {post.category}
        </span>

        <h1 className="font-display text-3xl md:text-5xl leading-tight mb-6">{post.title}</h1>

        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-10 pb-8 border-b border-white/10">
          <span className="flex items-center gap-1.5">
            <User className="w-4 h-4" /> {post.author}
          </span>
          <span className="flex items-center gap-1.5">
            <Calendar className="w-4 h-4" /> {post.date}
          </span>
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4" /> {post.readTime}
          </span>
        </div>

        <div className="prose-custom">{renderContent(post.content)}</div>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <div className="mt-16 pt-10 border-t border-white/10">
            <h3 className="font-display text-2xl mb-6">Related Posts</h3>
            <div className="grid sm:grid-cols-2 gap-6">
              {relatedPosts.map((rp) => (
                <Link
                  key={rp.slug}
                  to={`/blog/${rp.slug}`}
                  className="liquid-glass rounded-xl p-5 flex flex-col gap-3 hover:bg-white/5 transition-all group"
                >
                  <span className="text-xs text-orange-400">{rp.category}</span>
                  <h4 className="font-display text-lg text-white group-hover:text-orange-400 transition-colors leading-tight">
                    {rp.title}
                  </h4>
                  <span className="text-sm text-muted-foreground flex items-center gap-1 mt-auto group-hover:gap-2 transition-all">
                    Read more <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}

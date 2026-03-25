import { Mail, Phone, CalendarDays } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

const LinkedinIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
);
const YoutubeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/></svg>
);
const InstagramIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

export default function Contact() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="contact" className="py-24 md:py-32 bg-[hsl(201,100%,10%)]">
      <div ref={ref} className={cn("max-w-4xl mx-auto px-6 text-center transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
        <h2 className="font-display text-4xl md:text-6xl mb-4">Let's Work Together</h2>
        <p className="text-muted-foreground text-base md:text-lg mb-10 max-w-xl mx-auto">
          Open to freelance projects, consulting, and long-term partnerships.
        </p>

        <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 mb-12">
          <a
            href="mailto:akshayresu@gmail.com"
            className="liquid-glass rounded-full px-6 py-3.5 text-sm font-medium text-white flex items-center justify-center gap-2 hover:scale-105 transition-transform active:scale-95"
          >
            <Mail className="w-4 h-4" />
            akshayresu@gmail.com
          </a>
          <a
            href="https://wa.me/916281899650"
            target="_blank"
            rel="noreferrer"
            className="liquid-glass rounded-full px-6 py-3.5 text-sm font-medium text-white flex items-center justify-center gap-2 hover:scale-105 transition-transform active:scale-95"
          >
            <Phone className="w-4 h-4" />
            WhatsApp
          </a>
          <a
            href="https://calendly.com/akshayresu/30min?month=2026-03"
            target="_blank"
            rel="noreferrer"
            className="liquid-glass rounded-full px-6 py-3.5 text-sm font-medium text-white flex items-center justify-center gap-2 hover:scale-105 transition-transform active:scale-95"
          >
            <CalendarDays className="w-4 h-4" />
            Schedule a Call
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-4">
          <a href="https://www.linkedin.com/in/akshay-resu-9b9b17340/" target="_blank" rel="noreferrer" className="p-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-full transition-all">
            <LinkedinIcon />
          </a>
          <a href="https://youtube.com/@Abhinayresu45" target="_blank" rel="noreferrer" className="p-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-full transition-all">
            <YoutubeIcon />
          </a>
          <a href="https://www.instagram.com/akshay_resu002/" target="_blank" rel="noreferrer" className="p-3 text-muted-foreground hover:text-white hover:bg-white/5 rounded-full transition-all">
            <InstagramIcon />
          </a>
        </div>
      </div>
    </section>
  );
}

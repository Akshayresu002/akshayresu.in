import {
  Megaphone, Target, BarChart3, TestTube, PenTool, DollarSign,
  GitBranch, Video, TrendingUp, Handshake, Rocket, ShieldCheck
} from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

const skills = [
  { icon: Megaphone, label: 'Meta Ads & Facebook Ad Campaigns' },
  { icon: Target, label: 'Lead Generation Campaigns' },
  { icon: BarChart3, label: 'Business Account Analytics' },
  { icon: TestTube, label: 'Creative Testing & Scaling' },
  { icon: PenTool, label: 'Copywriting Strategies' },
  { icon: DollarSign, label: 'Budget Optimization' },
  { icon: GitBranch, label: 'Funnel Architecture' },
  { icon: Video, label: 'Video Funnel Launching' },
  { icon: TrendingUp, label: 'Content Growth Hacks' },
  { icon: Handshake, label: 'High Ticket Closing' },
  { icon: Rocket, label: 'Idea-to-Product Launching' },
  { icon: ShieldCheck, label: 'Sales Closing' },
];

const tools = ['Meta Ads Manager', 'PixelMe/Funnel Manager', 'Canva', 'Google Sheets'];

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 md:py-32 bg-[hsl(201,100%,10%)]">
      <div ref={ref} className={cn("max-w-7xl mx-auto px-6 transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
        <h2 className="font-display text-4xl md:text-5xl mb-4">About Me</h2>
        <p className="text-muted-foreground max-w-3xl text-base md:text-lg leading-relaxed mb-12">
          Akshay Resu is a Performance Marketer &amp; Media Buying Specialist. I architect and manage
          high-ROI paid campaigns across Meta, Google, and LinkedIn. With 2+ years of hands-on experience,
          I've managed ₹50K+ monthly ad budgets, driven 100K+ impressions, and built 1.5K+ engaged audiences.
        </p>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-12">
          {skills.map((skill, i) => (
            <div
              key={i}
              className="liquid-glass rounded-xl p-5 flex flex-col items-center text-center gap-3 hover:bg-white/5 transition-all duration-300 group"
            >
              <skill.icon className="w-6 h-6 text-orange-500 group-hover:scale-110 transition-transform" />
              <span className="text-sm text-muted-foreground group-hover:text-white transition-colors">{skill.label}</span>
            </div>
          ))}
        </div>

        {/* Tools */}
        <div className="flex flex-wrap gap-3 justify-center md:justify-start">
          {tools.map((tool, i) => (
            <span
              key={i}
              className="px-4 py-2 rounded-full text-xs font-medium bg-white/5 text-muted-foreground border border-white/10 hover:border-orange-500/50 hover:text-white transition-all"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

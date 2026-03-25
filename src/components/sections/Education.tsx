import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

const education = [
  {
    icon: GraduationCap,
    title: 'BTech - Computer Science',
    institution: 'Jain University',
    status: 'Currently Pursuing',
    accent: true,
  },
  {
    icon: Award,
    title: 'Performance Marketing Program',
    institution: 'Digital Marketing Institute',
    status: 'Completed',
    accent: false,
  },
  {
    icon: BookOpen,
    title: 'Advanced Digital Marketing',
    institution: 'Online Certification',
    status: 'Completed',
    accent: false,
  },
];

export default function Education() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="education" className="py-24 md:py-32">
      <div ref={ref} className={cn("max-w-7xl mx-auto px-6 transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
        <h2 className="font-display text-4xl md:text-5xl mb-4">Education</h2>
        <p className="text-muted-foreground max-w-2xl text-base md:text-lg mb-12">
          Continuous learning to stay ahead in the ever-evolving digital landscape.
        </p>

        <div className="grid md:grid-cols-3 gap-6">
          {education.map((edu, i) => (
            <div
              key={i}
              className="liquid-glass rounded-2xl p-7 flex flex-col items-start gap-4 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110",
                edu.accent ? "bg-orange-500/15 text-orange-400" : "bg-white/10 text-white"
              )}>
                <edu.icon className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-display text-xl text-white">{edu.title}</h3>
                <p className="text-muted-foreground text-sm mt-1">{edu.institution}</p>
              </div>
              <span className={cn(
                "mt-auto px-3 py-1 rounded-full text-xs font-medium border",
                edu.accent
                  ? "bg-orange-500/15 text-orange-400 border-orange-500/30"
                  : "bg-white/5 text-muted-foreground border-white/10"
              )}>
                {edu.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

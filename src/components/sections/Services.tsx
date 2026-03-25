import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';

const services = [
  {
    title: 'Meta Ads & Lead Generation',
    description: 'Crafting and optimizing high-performing Meta campaigns to drive quality leads and maximize ROAS.',
    tags: ['Lead Gen', 'ROAS Optimization', 'Creative Testing'],
  },
  {
    title: 'Performance Marketing for Business',
    description: 'End-to-end campaign management focused on scaling revenue and reducing cost per acquisition.',
    tags: ['Google Ads', 'Budget Scaling', 'CPA Reduction'],
  },
  {
    title: 'Content Strategy & Copywriting',
    description: 'High-converting ad copy and content frameworks for organic and paid channels.',
    tags: ['Ad Copy', 'Content Calendar', 'Hook Writing'],
  },
  {
    title: 'Campaign Architecture & Testing',
    description: 'Building structured campaign frameworks with A/B testing methodology.',
    tags: ['A/B Testing', 'Ad Structure', 'Audience Segmentation'],
  },
  {
    title: 'High Ticket Sales & Closing',
    description: 'Sales strategy and script development to close high-value deals.',
    tags: ['Sales Scripts', 'DM Closing', 'Offer Framing'],
  },
];

export default function Services() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="services" className="py-24 md:py-32">
      <div ref={ref} className={cn("max-w-7xl mx-auto px-6 transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
        <h2 className="font-display text-4xl md:text-5xl mb-4">Services</h2>
        <p className="text-muted-foreground max-w-2xl text-base md:text-lg mb-12">
          Strategic performance marketing solutions tailored to your growth goals.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div
              key={i}
              className="liquid-glass rounded-2xl p-7 flex flex-col gap-4 hover:bg-white/5 transition-all duration-300 group"
            >
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 font-display text-lg">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="font-display text-xl text-white group-hover:text-orange-400 transition-colors">
                {service.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                {service.description}
              </p>
              <div className="flex flex-wrap gap-2 mt-auto pt-2">
                {service.tags.map((tag, j) => (
                  <span
                    key={j}
                    className="px-3 py-1 rounded-full text-xs bg-orange-500/10 text-orange-400 border border-orange-500/20"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

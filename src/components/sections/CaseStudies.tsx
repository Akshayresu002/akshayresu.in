import { useScrollReveal } from '@/hooks/useScrollReveal';
import { cn } from '@/lib/utils';
import { useState } from 'react';

const caseStudies = [
  {
    title: 'Moltres Innovations (FinTech)',
    image: '/images/case-study-moltres.png',
    stats: [
      { label: 'Reach', value: '142,721' },
      { label: 'Spent', value: '₹13,320' },
      { label: 'CPL', value: '₹103' },
      { label: 'Impressions', value: '259,069' },
    ],
    strategy:
      'Lead generation via Meta Ads for a FinTech brand. Audience segmentation + creative iteration reduced CPL significantly.',
    tags: ['Meta Ads', 'Lead Gen', 'FinTech'],
  },
  {
    title: 'Performance Growth Campaign',
    image: '/images/case-study-performance.png',
    stats: [
      { label: 'Reach', value: '1000+' },
      { label: 'CTR', value: 'High' },
      { label: 'Sales', value: 'Increased' },
    ],
    strategy:
      'Conversion-focused campaign using retargeting audiences and split-tested creatives to improve add-to-cart and purchase rates.',
    tags: ['Conversion', 'Retargeting', 'eCommerce'],
  },
  {
    title: 'Content Growth & Personal Brand (LinkedIn)',
    image: '/images/case-study-linkedin.png',
    stats: [
      { label: 'Followers', value: '1.2K+' },
      { label: 'Impressions', value: '170K+' },
      { label: 'Total', value: '172K' },
      { label: 'Members Reached', value: '97K' },
    ],
    strategy:
      'Organic LinkedIn content strategy leveraging hooks, storytelling, and consistency. 1,689% growth vs prior 14 days.',
    tags: ['LinkedIn', 'Organic Growth', 'Personal Brand'],
  },
];

function ImageLightbox({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm cursor-zoom-out"
      onClick={onClose}
    >
      <img
        src={src}
        alt={alt}
        className="max-w-[90vw] max-h-[90vh] object-contain rounded-xl shadow-2xl animate-fade-rise"
      />
    </div>
  );
}

export default function CaseStudies() {
  const { ref, isVisible } = useScrollReveal();
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <>
      {lightboxImage && (
        <ImageLightbox src={lightboxImage.src} alt={lightboxImage.alt} onClose={() => setLightboxImage(null)} />
      )}

      <section id="work" className="py-24 md:py-32 bg-[hsl(201,100%,10%)]">
        <div ref={ref} className={cn("max-w-7xl mx-auto px-6 transition-all duration-700", isVisible ? "animate-fade-rise" : "opacity-0")}>
          <h2 className="font-display text-4xl md:text-5xl mb-2">Case Studies</h2>
          <p className="text-muted-foreground text-base md:text-lg mb-12">
            Real campaigns. Real results. No fluff.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {caseStudies.map((cs, i) => (
              <div
                key={i}
                className="liquid-glass rounded-2xl p-7 flex flex-col gap-5 hover:bg-white/5 transition-all duration-300 group"
              >
                <span className="inline-block self-start px-3 py-1 rounded-full text-xs font-medium bg-orange-500/15 text-orange-400 border border-orange-500/30">
                  Case Study
                </span>

                <h3 className="font-display text-xl text-white">{cs.title}</h3>

                {/* Case Study Image with hover-to-enlarge */}
                {cs.image && (
                  <div
                    className="relative overflow-hidden rounded-lg cursor-zoom-in group/img"
                    onClick={() => setLightboxImage({ src: cs.image, alt: cs.title })}
                  >
                    <img
                      src={cs.image}
                      alt={cs.title}
                      className="w-full h-40 object-cover rounded-lg transition-transform duration-500 group-hover/img:scale-110"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/20 transition-all duration-300 flex items-center justify-center">
                      <span className="text-white text-xs font-medium opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/50 px-3 py-1.5 rounded-full backdrop-blur-sm">
                        🔍 Click to enlarge
                      </span>
                    </div>
                  </div>
                )}

                {/* Stats Grid */}
                <div className="grid grid-cols-2 gap-3">
                  {cs.stats.map((stat, j) => (
                    <div key={j} className="bg-white/5 rounded-lg p-3 text-center">
                      <p className="text-white font-display text-lg">{stat.value}</p>
                      <p className="text-muted-foreground text-xs mt-0.5">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <p className="text-muted-foreground text-sm leading-relaxed">{cs.strategy}</p>

                <div className="flex flex-wrap gap-2 mt-auto pt-2">
                  {cs.tags.map((tag, j) => (
                    <span
                      key={j}
                      className="px-3 py-1 rounded-full text-xs bg-white/5 text-muted-foreground border border-white/10"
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
    </>
  );
}

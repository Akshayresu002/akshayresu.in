export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0"
      >
        <source
          src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4"
          type="video/mp4"
        />
      </video>

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(201,100%,13%)]/80 via-[hsl(201,100%,13%)]/60 to-[hsl(201,100%,13%)]/90 z-[1]" />

      {/* Content */}
      <div className="relative z-[2] max-w-5xl mx-auto px-6 pt-32 pb-20 text-center md:text-left">
        <h1 className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-[-2.46px] animate-fade-rise">
          Driving{' '}
          <em className="not-italic text-muted-foreground">Results,</em>
          <br />
          <em className="not-italic text-muted-foreground">Not Just Impressions.</em>
        </h1>

        <p className="mt-6 max-w-2xl text-muted-foreground text-base md:text-lg leading-relaxed animate-fade-rise-delay">
          Performance marketer specializing in Meta Ads, LinkedIn Growth &amp; Content Strategy.
          I help brands scale with data-driven campaigns and high-converting creative.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mt-8 justify-center md:justify-start animate-fade-rise-delay">
          <a
            href="#work"
            className="liquid-glass rounded-full px-8 py-3.5 text-sm font-medium text-white transition-transform hover:scale-105 active:scale-95 text-center"
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="rounded-full px-8 py-3.5 text-sm font-medium bg-white text-[hsl(201,100%,13%)] hover:bg-white/90 transition-all hover:scale-105 active:scale-95 text-center"
          >
            Let's Talk
          </a>
        </div>

        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start text-sm text-muted-foreground animate-fade-rise-delay-2">
          <span>3+ Years Experience</span>
          <span className="hidden sm:inline">·</span>
          <span>₹50K+ Monthly Adspend Managed</span>
          <span className="hidden sm:inline">·</span>
          <span>3+ Satisfied Clients</span>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageCircle, Phone } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { heroConfig } from '../config';

gsap.registerPlugin(ScrollTrigger);

const cargoBoxes = [
  'left-[48%] bottom-[43%] w-[11%] h-[10%]',
  'left-[58%] bottom-[43%] w-[12%] h-[12%]',
  'left-[69%] bottom-[43%] w-[10%] h-[9%]',
  'left-[61%] bottom-[55%] w-[10%] h-[8%]',
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const backgroundRef = useRef<HTMLImageElement>(null);
  const truckRef = useRef<HTMLDivElement>(null);
  const useFreightTitleLayout = heroConfig.title === 'Transport de marchandises partout au Maroc';

  if (!heroConfig.title && !heroConfig.backgroundImage && heroConfig.navLinks.length === 0) return null;

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { y: 36, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
      );

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 1,
        onUpdate: (self) => {
          if (backgroundRef.current) {
            gsap.set(backgroundRef.current, { yPercent: self.progress * 10, scale: 1.08 + self.progress * 0.04 });
          }
          if (truckRef.current) {
            gsap.set(truckRef.current, { yPercent: self.progress * 14 });
          }
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-screen w-full overflow-hidden bg-forest-dark"
    >
      {heroConfig.backgroundImage && (
        <img
          ref={backgroundRef}
          src={heroConfig.backgroundImage}
          alt=""
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover object-center"
          loading="eager"
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-r from-forest-dark via-forest-dark/70 to-forest-dark/20" />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-dark via-transparent to-forest-dark/35" />

      <nav className="absolute top-0 left-0 right-0 z-40 px-6 md:px-12 py-6 flex items-center justify-between">
        <a href="#hero" className="text-white" aria-label={`${heroConfig.brandName} accueil`}>
          <BrandLogo
            markClassName="border-white/45 bg-white/10"
            textClassName="text-lg"
          />
        </a>
        {heroConfig.navLinks.length > 0 && (
          <div className="hidden md:flex items-center gap-8 text-white/80 text-sm font-body">
            {heroConfig.navLinks.map((link) => (
              <a key={link.label} href={link.href} className="hover:text-white transition-colors duration-300">
                {link.label}
              </a>
            ))}
          </div>
        )}
        <a
          href={heroConfig.primaryCta.href}
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-sans font-semibold text-forest-dark transition-colors duration-300 hover:bg-offwhite"
        >
          <Phone className="h-4 w-4" strokeWidth={1.8} />
          {heroConfig.primaryCta.label}
        </a>
        <button className="md:hidden text-white" aria-label="Ouvrir le menu">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      <div className="relative z-20 flex min-h-screen items-center px-6 pb-20 pt-28 md:px-12 lg:pb-0">
        <div ref={contentRef} className="w-[min(342px,calc(100vw-3rem))] min-w-0 max-w-[342px] opacity-0 sm:w-full sm:max-w-2xl">
          {heroConfig.backgroundText && (
            <p className="mb-5 text-sm font-body uppercase text-white/70">
              {heroConfig.backgroundText}
            </p>
          )}
          <h1 className="max-w-full break-words text-3xl font-sans font-bold leading-[1.08] text-white sm:text-4xl md:text-6xl lg:text-7xl">
            {useFreightTitleLayout ? (
              <>
                <span className="block sm:inline">Transport de</span>
                <span className="block sm:ml-2 sm:inline">marchandises</span>
                <span className="block">partout au Maroc</span>
              </>
            ) : (
              heroConfig.title
            )}
          </h1>
          {heroConfig.description && (
            <p className="mt-6 max-w-full text-base font-body leading-relaxed text-white/72 md:text-lg">
              {heroConfig.description}
            </p>
          )}
          <div className="mt-8 flex w-full max-w-full flex-col gap-3 sm:max-w-none sm:flex-row">
            <a
              href={heroConfig.primaryCta.href}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-sans font-semibold text-forest-dark transition-colors duration-300 hover:bg-offwhite sm:w-auto"
            >
              <Phone className="h-4 w-4" strokeWidth={1.8} />
              {heroConfig.primaryCta.label}
            </a>
            <a
              href={heroConfig.secondaryCta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#25D366] bg-[#25D366] px-7 py-4 text-sm font-sans font-semibold text-forest-dark transition-colors duration-300 hover:border-[#2BE270] hover:bg-[#2BE270] sm:w-auto"
            >
              {heroConfig.secondaryCta.label}
              <MessageCircle className="h-4 w-4" strokeWidth={1.8} />
            </a>
          </div>
        </div>
      </div>

      {heroConfig.heroImage && (
        <div
          ref={truckRef}
          className="pointer-events-none absolute bottom-[4vw] right-[-24vw] z-10 hidden w-[72vw] max-w-[1080px] lg:block"
          aria-hidden="true"
        >
          <div className="relative">
            <div className="absolute inset-x-[20%] bottom-[12%] h-[18%] rounded-full bg-black/40 blur-3xl" />
            {cargoBoxes.map((box) => (
              <div
                key={box}
                className={`absolute ${box} z-30 rounded-sm border border-amber-950/25 bg-gradient-to-br from-amber-500 via-amber-700 to-amber-900 shadow-2xl`}
              />
            ))}
            <img
              src={heroConfig.heroImage}
              alt={heroConfig.heroImageAlt}
              className="relative z-20 w-full h-auto object-contain"
              loading="eager"
            />
          </div>
        </div>
      )}

      {heroConfig.overlayText && (
        <p className="absolute bottom-6 right-6 z-30 hidden text-sm font-body text-white/55 md:block">
          {heroConfig.overlayText}
        </p>
      )}
    </section>
  );
}

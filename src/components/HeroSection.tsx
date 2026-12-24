import { useEffect, useRef } from 'react';
import FadeIn from './FadeIn';
import Portrait from './Portrait';

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

const HERO_VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261218_054310_26f090bf-bf97-45b6-bcc1-47d82c746564.mp4';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Articles', href: '#articles' },
  { label: 'Contact', href: '#contact' },
];

const FOCUS_TAGS = ['AI Native Product', 'Design Systems', 'Open Source'];
const SHOW_PORTRAIT = false;

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const tryPlay = () => {
      video.play().catch(() => {});
    };
    if (video.readyState >= 2) tryPlay();
    else video.addEventListener('canplay', tryPlay, { once: true });

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) tryPlay();
        else video.pause();
      },
      { threshold: 0.1 },
    );
    observer.observe(video);

    return () => {
      observer.disconnect();
      video.removeEventListener('canplay', tryPlay);
    };
  }, []);

  useEffect(() => {
    const nav = document.querySelector('.site-nav');
    const onScroll = () => {
      nav?.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section className="relative flex h-screen flex-col overflow-x-clip bg-[#0C0C0C]">
      {/* Glass ribbon background video */}
      <video
        ref={videoRef}
        className="hero-bg-video"
        src={HERO_VIDEO_SRC}
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
      />
      <div className="hero-bg-veil" />

      {/* Floating glass navbar */}
      <FadeIn as="nav" delay={0} y={-20} className="site-nav">
        <div className="site-nav__inner">
          <a className="site-nav__brand" href="#top" aria-label="HyeJeong home">
            <span className="site-nav__brand-role">AI Product Manager</span>
          </a>

          <div className="site-nav__links">
            {NAV_LINKS.map((link) => (
              <a key={link.label} href={link.href} className="site-nav__link">
                {link.label}
              </a>
            ))}
          </div>

          <a className="site-nav__resume" href="#">
            Resume
            <ArrowUpRight />
          </a>
        </div>
      </FadeIn>

      {/* Giant heading */}
      <div className="relative z-10 mt-[52px] sm:mt-[50px] md:mt-[46px]">
        <FadeIn as="h1" delay={0.15} y={40} className="w-full">
          <span className="hero-title font-black">Hi, I&apos;m HyeJeong</span>
        </FadeIn>
      </div>

      {/* Focus tags */}
      <div className="hero-focus" aria-label="Focus areas">
        {FOCUS_TAGS.map((tag, i) => (
          <FadeIn key={tag} delay={0.65 + i * 0.08} y={16}>
            <span
              className="hero-focus__tag"
              style={{ ['--tag-delay' as string]: `${i * 0.45}s` }}
            >
              <span className="tag-border-glow" aria-hidden="true">
                <span className="hero-focus__glow-blob hero-focus__glow-blob--top" />
                <span className="hero-focus__glow-blob hero-focus__glow-blob--bottom" />
              </span>
              <span className="hero-focus__dot" />
              {tag}
            </span>
          </FadeIn>
        ))}
      </div>

      {/* Living Portrait (hidden for now) */}
      {SHOW_PORTRAIT && (
        <FadeIn delay={0.6} y={30} className="pointer-events-none absolute inset-0 z-20">
          <Portrait />
        </FadeIn>
      )}

      {/* Bottom bar */}
      <div className="relative z-30 mt-auto flex flex-col gap-5 px-6 pb-7 sm:flex-row sm:items-end sm:justify-between sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[280px] uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[380px] md:max-w-[460px]"
            style={{
              fontSize: 'clamp(0.875rem, 1.4vw, 1.5rem)',
              fontFamily: "'Barlow', 'DIN Alternate', 'HarmonyOS Sans SC', sans-serif",
              fontWeight: 200,
            }}
          >
            Designing AI products that matter.
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <div className="flex flex-wrap items-center gap-3 sm:justify-end">
            <a
              className="contact-btn glass-cta__btn glass-cta__btn--glass hero-contact-btn"
              href="#contact"
            >
              Contact Me
              <ArrowUpRight />
            </a>
            <a
              className="glass-cta__btn glass-cta__btn--solid hero-contact-btn"
              href="#projects"
            >
              View Projects
              <ArrowUpRight />
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

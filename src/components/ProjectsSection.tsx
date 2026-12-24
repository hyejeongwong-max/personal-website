import { useEffect, useRef } from 'react';
import FadeIn from './FadeIn';

type Project = {
  number: string;
  name: string;
  label: string;
  description: string;
  image: string;
};

const PROJECTS: Project[] = [
  {
    number: '01',
    name: 'CEP 志愿专家',
    label: 'AI EDUCATION · AIPM',
    description: '面向高考志愿填报场景的 AI 产品，2024.11 – 2026.09 负责从 0 到 1 的 AI 产品设计（详情待补充）。',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055344_5eff02e0-87a5-41ce-b64f-eb08da8f33db.png&w=1280&q=85',
  },
  {
    number: '02',
    name: '人民网项目 A（待补充）',
    label: 'PEOPLE.CN · PRODUCT',
    description: '人民网产品经理期间负责的内容 / 平台项目，项目详情待补充。',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055654_911201c5-36d9-4bc6-bac7-331adfce159f.png&w=1280&q=85',
  },
  {
    number: '03',
    name: '人民网项目 B（待补充）',
    label: 'PEOPLE.CN · PRODUCT',
    description: '人民网产品经理期间负责的内容 / 平台项目，项目详情待补充。',
    image:
      'https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260412_055759_963cfb0b-4bd1-4b0f-9d0a-09bd6cf95b2f.png&w=1280&q=85',
  },
];

export default function ProjectsSection() {
  const stackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const mobileQuery = window.matchMedia('(max-width: 880px)');

    const update = () => {
      raf = 0;
      const stack = stackRef.current;
      if (!stack) return;
      const cards = cardRefs.current;

      if (mobileQuery.matches) {
        cards.forEach((card) => {
          if (!card) return;
          card.style.transform = '';
          card.style.opacity = '';
        });
        return;
      }

      const rect = stack.getBoundingClientRect();
      const scrollable = stack.offsetHeight - window.innerHeight;
      const p = scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 1;
      const n = PROJECTS.length;
      const t = p * (n - 1);

      cards.forEach((card, i) => {
        if (!card) return;
        let ty = 105;
        let scale = 1;
        let opacity = 0;

        if (t >= i) {
          // current card recedes behind the next one
          const rec = Math.min(1, t - i);
          ty = 10 * rec;
          scale = 1 - 0.035 * rec;
          opacity = 1 - rec;
        } else if (i >= 1 && t >= i - 1) {
          // next card slides up from below
          const enter = t - (i - 1);
          ty = 105 * (1 - enter);
          scale = 1;
          opacity = 1;
        } else {
          // waiting cards stay clipped below the stage
          ty = 105;
          scale = 1;
          opacity = i === Math.floor(t) + 1 ? 1 : 0;
        }

        card.style.transform = `translateY(${ty}%) scale(${scale})`;
        card.style.opacity = String(opacity);
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    mobileQuery.addEventListener?.('change', update);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      mobileQuery.removeEventListener?.('change', update);
    };
  }, []);

  return (
    <section
      id="projects"
      className="relative z-10 bg-[#0C0C0C] px-[clamp(18px,3.5vw,58px)] pb-10 pt-10 md:pb-6 md:pt-[60px] lg:pt-[230px]"
    >
      <img
        src="https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7/Group_134-1.2e04f3ce.png"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute right-[11%] top-[24px] hidden w-[clamp(110px,12vw,175px)] lg:block"
      />

      <FadeIn y={40}>
        <h2
          className="hero-heading serif-heavy mb-10 text-center font-black uppercase tracking-tight sm:mb-14 md:mb-16"
          style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
        >
          Project
        </h2>
      </FadeIn>

      <div ref={stackRef} className="projects-stack">
        <div className="projects-stage">
          {PROJECTS.map((project, i) => (
            <div
              key={project.number}
              className="project-track"
              style={{ zIndex: i + 1 }}
            >
              <article
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="project-panel"
              >
                <header className="project-panel__header">
                  <strong>{project.number}</strong>
                  <div>
                    <span>{project.label}</span>
                    <h3 className="serif-heavy">{project.name}</h3>
                    <p>{project.description}</p>
                  </div>
                </header>
                <div className="project-capture">
                  <img
                    src={project.image}
                    alt={`${project.name} 项目截图`}
                    loading="lazy"
                    draggable={false}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

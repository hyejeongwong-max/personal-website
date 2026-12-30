import { useEffect, useRef } from 'react';
import FadeIn from './FadeIn';

function ArrowUpRight() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

type Article = {
  date: string;
  tag: string;
  title: string;
  excerpt: string;
  href: string;
};

const ARTICLES: Article[] = [
  {
    date: '2026.12',
    tag: '方法论',
    title: 'AI 产品从 0 到 1：如何定义问题与边界',
    excerpt:
      '在资源有限的情况下，怎样从真实用户问题出发，划定 AI 产品的能力边界与北极星指标。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.10',
    tag: '项目复盘',
    title: 'CEP 志愿专家复盘：把大模型做成靠谱的决策助手',
    excerpt:
      '一次 AI 教育产品的完整复盘：用户场景、能力评测、Prompt / Agent 设计与上线后的迭代。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.08',
    tag: '转型笔记',
    title: '从人民网到 AIPM：一个产品经理的 AI 转型路径',
    excerpt:
      '传统内容产品经理转向 AI 产品，需要补齐哪些能力，以及我踩过的那些坑。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.06',
    tag: '评测',
    title: 'AI 产品评测方法：如何判断一个模型能不能上线',
    excerpt:
      '从真实任务集、评测维度到线上数据闭环，一套可复用的 AI 能力评测框架。（正文待补充）',
    href: '#',
  },
];

export default function ArticlesSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const viewport = viewportRef.current;
    const rail = railRef.current;
    const bar = barRef.current;
    if (!wrap || !viewport || !rail) return;

    const mobile = window.matchMedia('(max-width: 880px)');
    let raf = 0;

    const update = () => {
      raf = 0;
      if (mobile.matches) {
        rail.style.transform = '';
        if (bar) bar.style.width = '100%';
        return;
      }
      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      const p =
        scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;
      const maxShift = Math.max(0, rail.scrollWidth - viewport.clientWidth);
      rail.style.transform = `translate3d(${-p * maxShift}px, 0, 0)`;
      if (bar) bar.style.width = `${(p * 100).toFixed(2)}%`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update);
    mobile.addEventListener?.('change', update);

    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      mobile.removeEventListener?.('change', update);
    };
  }, []);

  return (
    <section id="articles" className="relative z-10 bg-[#0C0C0C]">
      <div ref={wrapRef} className="articles-deck">
        <div className="articles-stage">
          <FadeIn y={40}>
            <h2
              className="hero-heading serif-heavy mb-10 text-center font-black uppercase tracking-tight sm:mb-14 md:mb-16"
              style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
            >
              Articles
            </h2>
          </FadeIn>

          <div ref={viewportRef} className="articles-viewport">
            <div ref={railRef} className="articles-rail">
              {ARTICLES.map((article, i) => (
                <a key={article.title} href={article.href} className="deck-article">
                  <span className="deck-article__num" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  <div className="deck-article__top">
                    <span className="deck-article__tag">{article.tag}</span>
                    <span className="deck-article__date">{article.date}</span>
                  </div>

                  <h3 className="deck-article__title">{article.title}</h3>
                  <p className="deck-article__excerpt">{article.excerpt}</p>

                  <span className="deck-article__more">
                    Read Article
                    <span className="deck-article__arrow">
                      <ArrowUpRight />
                    </span>
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="articles-progress" aria-hidden="true">
            <span ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

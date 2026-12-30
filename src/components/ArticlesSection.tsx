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
  abilities: string[];
  title: string;
  excerpt: string;
  href: string;
};

const ARTICLES: Article[] = [
  {
    date: '2026.12',
    tag: '方法论',
    abilities: ['需求洞察', '产品策略', '0→1 落地'],
    title: 'AI 产品从 0 到 1：如何定义问题与边界',
    excerpt:
      '在资源有限的情况下，怎样从真实用户问题出发，划定 AI 产品的能力边界与北极星指标。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.10',
    tag: '项目复盘',
    abilities: ['AI 能力设计', 'Prompt / Agent', '评测体系', '项目推进'],
    title: 'CEP 志愿专家复盘：把大模型做成靠谱的决策助手',
    excerpt:
      '一次 AI 教育产品的完整复盘：用户场景、能力评测、Prompt / Agent 设计与上线后的迭代。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.08',
    tag: '转型笔记',
    abilities: ['产品基本功', '用户研究', 'AI 转型'],
    title: '从人民网到 AIPM：一个产品经理的 AI 转型路径',
    excerpt:
      '传统内容产品经理转向 AI 产品，需要补齐哪些能力，以及我踩过的那些坑。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.06',
    tag: '评测',
    abilities: ['模型评测', '数据闭环', '上线决策'],
    title: 'AI 产品评测方法：如何判断一个模型能不能上线',
    excerpt:
      '从真实任务集、评测维度到线上数据闭环，一套可复用的 AI 能力评测框架。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.05',
    tag: '体验评测',
    abilities: ['用户研究', '竞品分析', '体验评测'],
    title: 'AI 搜索产品体验拆解：答案质量背后的产品取舍',
    excerpt:
      '对比主流 AI 搜索产品的回答结构、引用方式与追问体验，聊聊产品设计上的关键取舍。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.03',
    tag: '方法论',
    abilities: ['评测体系', 'Prompt 工程', '数据闭环'],
    title: 'Prompt 之外：为 AI 产品搭建一套可迭代的评测体系',
    excerpt:
      '从离线评测集到线上反馈，如何用一套可持续迭代的评测机制保证 AI 产品效果稳定。（正文待补充）',
    href: '#',
  },
  {
    date: '2026.01',
    tag: '行业观察',
    abilities: ['Agent 设计', '交互设计', '场景分析'],
    title: '从工具到同事：AI Agent 产品的交互设计思考',
    excerpt:
      '当 AI 从被动工具变成主动协作的 Agent，产品交互与信任机制应该如何重新设计。（正文待补充）',
    href: '#',
  },
];

export default function ArticlesSection() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const arenaRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const arena = arenaRef.current;
    const bar = barRef.current;
    if (!wrap || !arena) return;

    const mobile = window.matchMedia('(max-width: 880px)');
    let raf = 0;

    const update = () => {
      raf = 0;
      const cards = cardRefs.current.filter(Boolean) as HTMLElement[];
      if (!cards.length) return;

      if (mobile.matches) {
        cards.forEach((card) => {
          card.style.transform = '';
          const inner = card.querySelector<HTMLElement>('.deck-article__inner');
          if (inner) inner.style.opacity = '';
        });
        if (bar) bar.style.width = '100%';
        return;
      }

      const rect = wrap.getBoundingClientRect();
      const scrollable = wrap.offsetHeight - window.innerHeight;
      const p =
        scrollable > 0 ? Math.min(1, Math.max(0, -rect.top / scrollable)) : 0;

      const vw = window.innerWidth;
      const n = cards.length;
      const cardW = cards[0].offsetWidth;
      const gap = 24;
      const spacing = cardW + gap;
      const sidePad = Math.max(24, (vw - 1320) / 2);

      // how far the row must travel so the last card ends at the right padding
      const shiftMax = Math.max(
        0,
        (n - 1) * spacing + cardW / 2 - (vw / 2 - sidePad),
      );

      // phase 1: cards fan out from a stacked deck into a horizontal row
      const raw = Math.min(1, Math.max(0, p / 0.2));
      const fan = raw * raw * (3 - 2 * raw);
      const shift = p * shiftMax;

      cards.forEach((card, i) => {
        const stackX = i * 18;
        const stackY = i * 1;
        const rowX = i * spacing;
        const rowY = 0;

        const x = stackX * (1 - fan) + rowX * fan - shift;
        const y = stackY * (1 - fan) + rowY * fan;

        card.style.transform = `translate(-50%, 0) translate3d(${x.toFixed(
          1,
        )}px, ${y.toFixed(1)}px, 0)`;

        const inner = card.querySelector<HTMLElement>('.deck-article__inner');
        if (inner) {
          const reveal =
            i === 0
              ? 1
              : Math.min(1, Math.max(0, (fan - 0.45) / 0.45));
          inner.style.opacity = reveal.toFixed(3);
        }
      });

      if (bar) {
        bar.style.width = `${(p * 100).toFixed(2)}%`;
        const track = bar.parentElement;
        if (track) {
          const cardH = (cardW * 32) / 27;
          track.style.top = `${arena.offsetTop + cardH + 72}px`;
        }
      }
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
              className="hero-heading serif-heavy mb-8 text-center font-black uppercase tracking-tight md:mb-10"
              style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
            >
              Articles
            </h2>
          </FadeIn>

          <div ref={arenaRef} className="articles-arena">
            {ARTICLES.map((article, i) => (
              <a
                key={article.title}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                href={article.href}
                className="deck-article"
                style={{ zIndex: ARTICLES.length - i }}
              >
                <div className="deck-article__inner">
                <span className="deck-article__num" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="deck-article__top">
                  <span className="deck-article__tag">{article.tag}</span>
                  <span className="deck-article__date">{article.date}</span>
                </div>

                <h3 className="deck-article__title">{article.title}</h3>
                <p className="deck-article__excerpt">{article.excerpt}</p>

                <div className="deck-article__abilities">
                  {article.abilities.map((ability) => (
                    <span key={ability} className="deck-article__ability">
                      {ability}
                    </span>
                  ))}
                </div>

                <span className="deck-article__more">
                  Read Article
                  <span className="deck-article__arrow">
                    <ArrowUpRight />
                  </span>
                </span>
                </div>
              </a>
            ))}
          </div>

          <div className="articles-progress" aria-hidden="true">
            <span ref={barRef} />
          </div>
        </div>
      </div>
    </section>
  );
}

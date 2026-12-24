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
];

export default function ArticlesSection() {
  return (
    <section
      id="articles"
      className="relative z-10 bg-[#0C0C0C] px-6 pb-10 pt-10 md:px-10 md:pb-[60px] md:pt-[60px] lg:px-16"
    >
      <div className="mx-auto max-w-[1200px]">
        <FadeIn y={40}>
          <h2
            className="hero-heading serif-heavy mb-10 text-center font-black uppercase tracking-tight sm:mb-14 md:mb-16"
            style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
          >
            Articles
          </h2>
        </FadeIn>

        <div className="articles-list">
          {ARTICLES.map((article, i) => (
            <FadeIn key={article.title} delay={i * 0.1} y={22}>
              <a href={article.href} className="article-row">
                <span className="article-row__index">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="article-row__main">
                  <div className="article-row__meta">
                    <span className="article-row__tag">{article.tag}</span>
                    <span>{article.date}</span>
                  </div>
                  <h3 className="article-row__title">{article.title}</h3>
                  <p className="article-row__excerpt">{article.excerpt}</p>
                </div>

                <span className="article-row__arrow" aria-hidden="true">
                  <ArrowUpRight />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

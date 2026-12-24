import FadeIn from './FadeIn';

type Skill = {
  index: string;
  name: string;
  nameEn: string;
  subtitle: string;
  description: string;
  metric: string;
};

const SKILLS: Skill[] = [
  {
    index: '01',
    name: 'AI 产品策略',
    nameEn: 'AI Strategy',
    subtitle: 'AI Product Strategy',
    description: '从用户问题与业务目标出发，定义 AI 产品的机会、边界、北极星指标与迭代节奏。',
    metric: '0 → 1',
  },
  {
    index: '02',
    name: 'AI 能力设计',
    nameEn: 'AI Design',
    subtitle: 'AI Capability Design',
    description: '模型选型与评测、Prompt / Agent / RAG 产品设计、数据闭环与效果优化。',
    metric: 'Agent · RAG · Eval',
  },
  {
    index: '03',
    name: '产品基本功',
    nameEn: 'Product Craft',
    subtitle: 'Product Craft',
    description: '用户研究与需求分析、PRD 与方案设计、原型设计、数据分析与跨团队推进。',
    metric: '5+ YRS',
  },
  {
    index: '04',
    name: '行业与业务理解',
    nameEn: 'Domain',
    subtitle: 'Domain Knowledge',
    description: '媒体与内容行业（人民网 5 年+）、教育与志愿填报场景（CEP 志愿专家）。',
    metric: 'Media · Edu',
  },
  {
    index: '05',
    name: '工具栈',
    nameEn: 'Toolkit',
    subtitle: 'Tools & Stack',
    description: 'Figma、Axure、SQL、数据分析工具与主流 AI 工具（清单待补充）。',
    metric: 'Figma · SQL',
  },
];

const MARQUEE_REPEATS = 6;

function SkillRow({ skill, i }: { skill: Skill; i: number }) {
  const flowFrom = i % 2 === 0 ? 'top' : 'bottom';

  return (
    <FadeIn delay={i * 0.08} y={24}>
      <div
        className="skill-row"
        data-flow-from={flowFrom}
      >
        {/* base content */}
        <div className="skill-row__base">
          <span className="skill-row__index">{skill.index}</span>
          <div className="skill-row__name">
            <h3>{skill.nameEn}</h3>
            <span>{skill.subtitle}</span>
          </div>
          <p className="skill-row__desc">{skill.description}</p>
          <strong className="skill-row__metric">{skill.metric}</strong>
          <i className="skill-row__arrow">↗</i>
        </div>

        {/* hover marquee overlay */}
        <div className="skill-row__marquee" aria-hidden="true">
          <div className="skill-row__track">
            {Array.from({ length: MARQUEE_REPEATS }).map((_, r) => (
              <div className="skill-row__repeat" key={r}>
                <span>{skill.index} / Skill</span>
                <b>{skill.nameEn}</b>
                <em>
                  <i />
                  Verified
                </em>
                <strong>↗</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-10 bg-[#0C0C0C] px-6 pb-10 pt-10 md:px-10 md:pb-[60px] md:pt-[60px] lg:px-16"
    >
      <div className="mx-auto max-w-[1400px]">
        <FadeIn y={40}>
          <h2
            className="hero-heading serif-heavy mb-10 text-center font-black uppercase tracking-tight sm:mb-14 md:mb-16"
            style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
          >
            Skills
          </h2>
        </FadeIn>

        <div>
          {SKILLS.map((skill, i) => (
            <SkillRow key={skill.index} skill={skill} i={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

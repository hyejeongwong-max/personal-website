import FadeIn from './FadeIn';

type Skill = {
  index: string;
  nameEn: string;
  subtitle: string;
  description: string;
  metric: string;
  href: string;
};

const SKILLS: Skill[] = [
  {
    index: '01',
    nameEn: 'HV Analysis',
    subtitle: 'Horizontal-Vertical Analysis',
    description:
      '横纵分析法深度研究：纵轴讲清来龙去脉，横轴对比竞品同类，交叉给出判断，输出万字级 PDF / Markdown 报告。',
    metric: 'Python · Deep Research',
    href: 'https://github.com/hyejeongwong-max/hyejeong-skills/tree/main/hv-analysis',
  },
  {
    index: '02',
    nameEn: 'Agent Cast',
    subtitle: 'Multi-model Agent Casting',
    description:
      '让你正在用的 AI 编程助手在需要时调用本机其他 AI 助手（Claude / GPT / Gemini 等）：独立出方案、审改动、派活、多模型协作。',
    metric: 'Python · Multi-model',
    href: 'https://github.com/hyejeongwong-max/hyejeong-skills/tree/main/agent-cast',
  },
  {
    index: '03',
    nameEn: 'Skill AIPM',
    subtitle: 'Agent Skills for AIPM',
    description:
      '为 AI 产品经理打造的 Agent Skills：产品决策链（BRD→MRD→PRD）、求职链路、能力建设与知识沉淀。',
    metric: 'Python · Agent Skills',
    href: 'https://github.com/hyejeongwong-max/skill-AIPM',
  },
  {
    index: '04',
    nameEn: 'AI Weekly Digest',
    subtitle: 'Weekly AI Digest Skill',
    description:
      '扫 60+ 个顶级 AI Builder 的 X 账号，只留当天能用的工具、工作流和提示词，产出中文周报。',
    metric: 'Agent Skill · Weekly',
    href: 'https://github.com/hyejeongwong-max/ai-weekly-digest',
  },
  {
    index: '05',
    nameEn: 'Travel Viz',
    subtitle: 'Travel Plan Viz Skill',
    description:
      '一句话把旅行行程变成单文件 HTML：交互地图 + 每日时间轴 + 订票倒推提醒，手机优先、文字离线可读。',
    metric: 'JavaScript · Single HTML',
    href: 'https://github.com/hyejeongwong-max/hyejeong-travel-viz',
  },
  {
    index: '06',
    nameEn: 'Leader',
    subtitle: 'Goal Brief for Agents',
    description:
      '把一句话的想法拆成 AI Agent 能独立跑完的目标任务书，直接可跑，适用于把活分给多个 Agent 并行。',
    metric: 'Skill · Task Brief',
    href: 'https://github.com/hyejeongwong-max/hyejeong-skills/tree/main/leader',
  },
];

const MARQUEE_REPEATS = 6;

function SkillRow({ skill, i }: { skill: Skill; i: number }) {
  const flowFrom = i % 2 === 0 ? 'top' : 'bottom';

  return (
    <FadeIn delay={i * 0.08} y={24}>
      <a
        className="skill-row"
        data-flow-from={flowFrom}
        href={skill.href}
        target="_blank"
        rel="noreferrer"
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
                  GitHub
                </em>
                <strong>↗</strong>
              </div>
            ))}
          </div>
        </div>
      </a>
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

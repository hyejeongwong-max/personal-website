import AnimatedText from './AnimatedText';
import FadeIn from './FadeIn';

const INTRO =
  '我是王惠晶，一名 AI 产品经理。2018 年到 2024 年在人民网担任产品经理，2024 年底加入古道识途，负责 CEP 志愿专家的 AI 产品设计。我相信好的 AI 产品不是堆叠模型能力，而是真正解决用户的问题。期待和你交流，一起做出更好的产品！';

const ASSET_BASE =
  'https://shrug-person-78902957.figma.site/_components/v2/ebb2b8f25d8e24d5f0a5ca8af4c950de81aa2fd7';

const EXPERIENCE = [
  {
    company: '古道识途',
    role: 'AIPM 项目负责人',
    period: '2024.11 – 2026.09',
    summary: '负责 CEP 志愿专家 AI 产品从 0 到 1 的规划与落地。',
  },
  {
    company: '人民网',
    role: '产品经理',
    period: '2018.11 – 2024.07',
    summary: '内容 / 媒体产品线的产品设计与迭代（项目详情待补充）。',
  },
];

const SHOW_EXPERIENCE_1 = false;

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative flex items-center justify-center overflow-hidden bg-[#0C0C0C] px-5 pb-10 pt-[160px] sm:px-8 md:px-10 md:pb-[60px] md:pt-[240px]"
    >
      {/* decorative corner 3D images */}
      <FadeIn
        delay={0.1}
        x={-80}
        y={0}
        duration={0.9}
        className="pointer-events-none absolute left-[0.5%] top-[4%] hidden lg:block"
      >
        <img
          src={`${ASSET_BASE}/moon_icon.11395d36.png`}
          alt=""
          className="w-[100px] sm:w-[136px] md:w-[178px]"
        />
      </FadeIn>

      <div className="relative z-10 flex flex-col items-center gap-10 sm:gap-14 md:gap-16">
        <AnimatedText
          text={INTRO}
          className="max-w-[760px] text-center font-light leading-relaxed text-[#D7E2EA] text-[clamp(1.25rem,2.4vw,1.75rem)] min-[1280px]:max-w-[900px] min-[1360px]:max-w-[1040px]"
        />

        {/* 隐藏 1：Experience 卡片 */}
        {SHOW_EXPERIENCE_1 && (
        <div className="w-full max-w-[740px] pb-[60px] pt-[60px] min-[1280px]:max-w-[880px] min-[1360px]:max-w-[1000px]">
          <div className="flex flex-col gap-4 md:gap-5">
            {EXPERIENCE.map((exp, i) => (
              <FadeIn key={exp.company} delay={i * 0.1} y={24}>
                <div className="exp-card">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                    <div className="exp-card__heading">
                      <h3 className="serif-heavy exp-card__company">{exp.company}</h3>
                      <span className="exp-card__role">{exp.role}</span>
                    </div>
                    <span className="exp-card__period">{exp.period}</span>
                  </div>
                  <p className="exp-card__summary">{exp.summary}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
        )}
      </div>
    </section>
  );
}

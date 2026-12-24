import FadeIn from './FadeIn';

type ContactItem = {
  number: string;
  name: string;
  description: string;
  href: string;
  external?: boolean;
};

const CONTACTS: ContactItem[] = [
  {
    number: '01',
    name: 'Email / 邮箱',
    description: '商务合作、工作机会或项目交流，欢迎邮件联系。【邮箱地址待补充】',
    href: '#',
  },
  {
    number: '02',
    name: 'WeChat / 微信',
    description: '添加好友请备注来意。【微信号待补充】',
    href: '#',
  },
  {
    number: '03',
    name: '小红书',
    description: '分享 AI 产品实践、项目复盘与日常思考。【主页链接待补充】',
    href: '#',
    external: true,
  },
  {
    number: '04',
    name: '即刻',
    description: 'AI 产品观察与阶段性记录。【主页链接待补充】',
    href: '#',
    external: true,
  },
  {
    number: '05',
    name: 'LinkedIn / 领英',
    description: '职业经历与人脉连接。【主页链接待补充】',
    href: '#',
    external: true,
  },
];

export default function ContactListSection() {
  return (
    <section
      id="contact"
      className="rounded-t-[40px] bg-white px-5 py-10 sm:rounded-t-[50px] sm:px-8 md:rounded-t-[60px] md:px-10 md:py-[60px]"
    >
      <FadeIn y={40}>
        <h2
          className="serif-heavy mb-10 text-center font-black uppercase tracking-tight text-[#0C0C0C] md:mb-[60px]"
          style={{ fontSize: 'clamp(3rem, 6vw, 84px)' }}
        >
          Contact Me
        </h2>
      </FadeIn>

      <div className="mx-auto max-w-5xl">
        {CONTACTS.map((item, i) => (
          <FadeIn key={item.number} delay={i * 0.1} y={30}>
            <a
              href={item.href}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
              className="group flex items-start gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 transition-opacity duration-200 hover:opacity-60 sm:gap-6 sm:py-10 md:gap-10 md:py-12"
            >
              <span
                className="shrink-0 font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </span>
              <div className="flex flex-col gap-2 md:gap-4">
                <h3
                  className="font-medium uppercase text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {item.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C] opacity-60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {item.description}
                </p>
              </div>
            </a>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

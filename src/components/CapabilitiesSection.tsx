import { useEffect, useRef, useState } from 'react';
import FadeIn from './FadeIn';

const EMAIL = 'wanghuijing6670@163.com';

type ContactItem = {
  number: string;
  name: string;
  description: string;
  kind: 'copy' | 'qr' | 'link';
  href?: string;
  qrImage?: string;
};

const CONTACTS: ContactItem[] = [
  {
    number: '01',
    name: '邮箱/ wanghuijing6670@163.com',
    description: '商务合作、工作机会或项目交流，点击复制邮箱地址。',
    kind: 'copy',
  },
  {
    number: '02',
    name: '微信',
    description: '想一起做点有意思的事吗？联系我吧',
    kind: 'qr',
    qrImage: 'wechat-qr.jpg',
  },
  {
    number: '03',
    name: 'GitHub',
    description: '开源项目、代码实践与 AI 产品实验。',
    kind: 'link',
    href: 'https://github.com/hyejeongwong-max',
  },
  {
    number: '04',
    name: '小红书',
    description: '分享 AI 产品实践、项目复盘与日常思考。',
    kind: 'link',
    href: 'https://www.xiaohongshu.com/user/profile/68441b02000000001d0083f4',
  },
];

const HINTS: Record<ContactItem['kind'], string> = {
  copy: '点击复制',
  qr: '悬浮查看二维码',
  link: '打开 ↗',
};

export default function ContactListSection() {
  const [toast, setToast] = useState<string | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), 2200);
  };

  const copyEmail = async () => {
    if (!EMAIL || EMAIL.includes('待补充')) {
      showToast('邮箱地址待补充');
      return;
    }
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`已复制邮箱：${EMAIL}`);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = EMAIL;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast(`已复制邮箱：${EMAIL}`);
    }
  };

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
        {CONTACTS.map((item, i) => {
          const rowClass =
            'contact-row group relative flex w-full items-center gap-4 border-t border-[rgba(12,12,12,0.15)] py-8 text-left sm:gap-6 sm:py-10 md:gap-10 md:py-12';
          const content = (
            <>
              <span
                className="shrink-0 font-black leading-none text-[#0C0C0C]"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {item.number}
              </span>
              <div className="flex min-w-0 flex-col gap-2 md:gap-4">
                <h3
                  className={`font-medium text-[#0C0C0C] ${item.kind === 'copy' ? '' : 'uppercase'}`}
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
              <span className="contact-row__hint">{HINTS[item.kind]}</span>
            </>
          );

          return (
            <FadeIn key={item.number} delay={i * 0.1} y={30}>
              {item.kind === 'copy' ? (
                <button
                  type="button"
                  onClick={copyEmail}
                  className={rowClass}
                >
                  {content}
                </button>
              ) : item.kind === 'qr' ? (
                <div
                  role="button"
                  tabIndex={0}
                  aria-label="查看微信二维码"
                  onClick={() => setQrOpen((v) => !v)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setQrOpen((v) => !v);
                    }
                  }}
                  className={`contact-row--qr ${rowClass} ${qrOpen ? 'is-open' : ''}`}
                >
                  {content}
                  <span className="contact-row__qr" aria-hidden="true">
                    <span className="contact-row__qr-img">
                      <img src={item.qrImage} alt="微信二维码" />
                    </span>
                    <span className="contact-row__qr-cap">
                      <strong>扫码添加微信</strong>
                      <em>请备注来意</em>
                    </span>
                  </span>
                </div>
              ) : (
                <a
                  href={item.href || '#'}
                  target={item.href && item.href !== '#' ? '_blank' : undefined}
                  rel={item.href && item.href !== '#' ? 'noreferrer' : undefined}
                  onClick={(e) => {
                    if (!item.href || item.href === '#') {
                      e.preventDefault();
                      showToast(`${item.name} 链接待补充`);
                    }
                  }}
                  className={rowClass}
                >
                  {content}
                </a>
              )}
            </FadeIn>
          );
        })}
      </div>

      {toast && (
        <div className="contact-toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </section>
  );
}

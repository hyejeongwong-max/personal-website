import { useCallback, useEffect, useRef, useState } from 'react';

const GIFS = [
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/1b8ef690-efca-480f-8ee9-e957ee765c45.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/ddfb9ec7-bcd9-4e67-b2a6-d96133675e32.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/3f1e89dc-a66c-4eb6-a1d6-5038d1a82350.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/afa48aac-ccf0-48dd-8f26-7a56b26c4d21.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/89d97acf-a51b-4410-ae45-1bec4ecfc502.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/9473cb17-0074-4f84-b65c-3e8d04588f64.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/7d852a75-118b-4abb-acd0-36547b48b98d.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/63502f6d-f6e7-4223-8990-c30338b84a6f.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/13299bdf-dcf0-4c24-b804-07e22d112d53.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/882b7a26-d261-448f-81ec-323e323bd0fd.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/12ef846b-927b-4abc-86b9-87ad25f3d2ad.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e012294b-de34-4222-9ef0-56d42bbf36cf.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/535c2658-44f0-4dd0-964a-9984d1d79e74.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/107c1aad-e4bb-4342-bb3e-660fefdf3431.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/75d3d025-0eec-493a-bd12-c34594d354a8.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6aae6196-87e4-4189-85d0-cd495e3f0646.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/f65f7fc1-2c38-4509-b139-9f4c33d73a1c.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/dbfa6ae6-88a1-43b2-bddd-eb28bba381fb.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/179d3b2f-79ad-4b49-9a97-3f7afd313ee4.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/6394135c-baa5-4a93-9831-0d0ae16bc3c0.gif',
  'https://d2ol7oe51mr4n9.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/e39f85d8-8eaf-42cc-92e4-96a670223fb0.gif',
];

const ROW_1 = [...GIFS.slice(0, 11), ...GIFS.slice(0, 11), ...GIFS.slice(0, 11)];
const ROW_2 = [...GIFS.slice(11), ...GIFS.slice(11), ...GIFS.slice(11)];

function Tile({ src }: { src: string }) {
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      width={420}
      height={270}
      draggable={false}
      className="h-[270px] w-[420px] shrink-0 select-none rounded-2xl object-cover"
      style={{ WebkitUserDrag: 'none' } as React.CSSProperties}
    />
  );
}

export default function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);

  const dragRef = useRef(0);
  const dragStartRef = useRef(0);
  const startXRef = useRef(0);
  const draggingRef = useRef(false);
  const [dragging, setDragging] = useState(false);

  const apply = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    const sectionTop = section.offsetTop;
    const offset =
      (window.scrollY - sectionTop + window.innerHeight) * 0.3 + dragRef.current;
    if (row1Ref.current) {
      row1Ref.current.style.transform = `translateX(${offset - 200}px)`;
    }
    if (row2Ref.current) {
      row2Ref.current.style.transform = `translateX(${-(offset - 200)}px)`;
    }
  }, []);

  useEffect(() => {
    apply();
    window.addEventListener('scroll', apply, { passive: true });
    window.addEventListener('resize', apply);
    return () => {
      window.removeEventListener('scroll', apply);
      window.removeEventListener('resize', apply);
    };
  }, [apply]);

  const onPointerDown = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    draggingRef.current = true;
    startXRef.current = e.clientX;
    dragStartRef.current = dragRef.current;
    setDragging(true);
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!draggingRef.current) return;
    dragRef.current = dragStartRef.current + (e.clientX - startXRef.current);
    apply();
  };

  const endDrag = (e: React.PointerEvent<HTMLElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
      className={`select-none overflow-hidden bg-[#0C0C0C] pb-10 pt-[86px] sm:pt-[100px] md:pb-[60px] md:pt-[140px] ${
        dragging ? 'cursor-grabbing' : 'cursor-grab'
      }`}
      style={{ touchAction: 'pan-y' }}
    >
      <div className="flex flex-col gap-3">
        <div
          ref={row1Ref}
          className="flex gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_1.map((src, i) => (
            <Tile key={`r1-${i}`} src={src} />
          ))}
        </div>
        <div
          ref={row2Ref}
          className="flex gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_2.map((src, i) => (
            <Tile key={`r2-${i}`} src={src} />
          ))}
        </div>
      </div>
    </section>
  );
}

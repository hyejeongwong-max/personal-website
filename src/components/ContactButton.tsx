import type { ReactNode } from 'react';

type ContactButtonProps = {
  children?: ReactNode;
  href?: string;
  className?: string;
};

export default function ContactButton({
  children = 'Contact Me',
  href = '#contact',
  className = '',
}: ContactButtonProps) {
  return (
    <a
      href={href}
      className={`contact-btn glass-cta__btn glass-cta__btn--glass hero-contact-btn ${className}`}
    >
      {children}
    </a>
  );
}

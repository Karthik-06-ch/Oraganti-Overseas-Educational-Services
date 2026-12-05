import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export interface HeadingSegment {
  text: string;
  italic?: boolean;
}

interface BlurRevealHeadingProps {
  segments: HeadingSegment[];
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  trigger?: 'mount' | 'view';
  baseDelay?: number;
  stagger?: number;
}

/**
 * Replicates the signature Framer word/chunk blur-to-sharp entrance:
 * filter: blur(12px) -> blur(0px), opacity: 0 -> 1, y: 6px -> 0px
 * staggered at ~55-75ms per word (~420ms per word).
 */
export const BlurRevealHeading: React.FC<BlurRevealHeadingProps> = ({
  segments,
  as = 'h2',
  className = '',
  trigger = 'view',
  baseDelay = 0,
  stagger = 0.055,
}) => {
  // Tokenize into words preserving italic styling
  const tokens: { word: string; italic?: boolean }[] = [];
  segments.forEach((seg) => {
    const words = seg.text.trim().split(/\s+/);
    words.forEach((w) => {
      if (w) tokens.push({ word: w, italic: seg.italic });
    });
  });

  const Tag = motion[as];

  return (
    <Tag
      className={className}
      initial="hidden"
      {...(trigger === 'mount'
        ? { animate: 'visible' }
        : { whileInView: 'visible', viewport: { once: true, amount: 'some' } })}
      variants={{
        hidden: {},
        visible: {
          transition: {
            delayChildren: baseDelay,
            staggerChildren: stagger,
          },
        },
      }}
    >
      {tokens.map((tok, i) => (
        <motion.span
          key={`${tok.word}-${i}`}
          className={`inline-block mr-[0.26em] last:mr-0 ${
            tok.italic ? 'font-serif-italic font-normal tracking-[-0.01em]' : ''
          }`}
          variants={{
            hidden: { opacity: 0, filter: 'blur(12px)', y: 6 },
            visible: {
              opacity: 1,
              filter: 'blur(0px)',
              y: 0,
              transition: { duration: 0.42, ease: EASE_OUT },
            },
          }}
        >
          {tok.word}
        </motion.span>
      ))}
    </Tag>
  );
};

interface RevealItemProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  trigger?: 'mount' | 'view';
  y?: number;
  blur?: number;
}

export const RevealItem: React.FC<RevealItemProps> = ({
  children,
  className = '',
  delay = 0,
  trigger = 'view',
  y = 12,
  blur = 6,
}) => {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, filter: `blur(${blur}px)` }}
      {...(trigger === 'mount'
        ? {
            animate: { opacity: 1, y: 0, filter: 'blur(0px)' },
            transition: { duration: 0.42, delay, ease: EASE_OUT },
          }
        : {
            whileInView: { opacity: 1, y: 0, filter: 'blur(0px)' },
            viewport: { once: true, amount: 'some' },
            transition: { duration: 0.42, delay, ease: EASE_OUT },
          })}
    >
      {children}
    </motion.div>
  );
};

interface HoverLiftCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

/**
 * Exact measured hover from the recording:
 * Card lifts translateY(-8px) over ~220ms with zero image scaling.
 */
export const HoverLiftCard: React.FC<HoverLiftCardProps> = ({
  children,
  className = '',
  onClick,
}) => {
  return (
    <motion.div
      onClick={onClick}
      whileHover={{ y: -8 }}
      transition={{ duration: 0.22, ease: EASE_OUT }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

interface ActionPillProps {
  label: string;
  onClick?: () => void;
  href?: string;
  target?: string;
  variant?: 'dark' | 'lime' | 'light' | 'glass';
  size?: 'sm' | 'md';
  className?: string;
  type?: 'button' | 'submit';
}

/**
 * Exact pill button with circular icon badge.
 * Rest: arrow rotated -45deg (diagonal up-right).
 * Hover: arrow smoothly rotates to 0deg (horizontal right) over 200ms.
 */
export const ActionPill: React.FC<ActionPillProps> = ({
  label,
  onClick,
  href,
  target,
  variant = 'dark',
  size = 'md',
  className = '',
  type = 'button',
}) => {
  const pillStyles = {
    dark: 'bg-[#111C14] text-white hover:bg-[#19281D]',
    lime: 'bg-[#C6F662] text-[#111C14] hover:bg-[#d2f97d]',
    light: 'bg-white text-[#111C14] border border-black/10 hover:bg-[#F7F6F2]',
    glass:
      'bg-white/15 backdrop-blur-md text-white border border-white/20 hover:bg-white/25',
  }[variant];

  const badgeStyles = {
    dark: 'bg-[#C6F662] text-[#111C14]',
    lime: 'bg-[#111C14] text-[#C6F662]',
    light: 'bg-[#111C14] text-[#C6F662]',
    glass: 'bg-white text-[#111C14]',
  }[variant];

  const padding =
    size === 'sm'
      ? 'pl-4 pr-1.5 py-1.5 text-[13px] gap-2.5'
      : 'pl-5 pr-1.5 py-1.5 text-[14px] gap-3';
  const badgeSize = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';

  const content = (
    <>
      <span className="font-medium tracking-[-0.01em] whitespace-nowrap">{label}</span>
      <span
        className={`${badgeSize} ${badgeStyles} rounded-full flex items-center justify-center shrink-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]`}
      >
        <ArrowRight className="w-3.5 h-3.5 -rotate-45 group-hover:rotate-0 transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)]" />
      </span>
    </>
  );

  const sharedClass = `group inline-flex items-center rounded-full cursor-pointer transition-colors duration-200 ${pillStyles} ${padding} ${className}`;

  if (href) {
    return (
      <a href={href} target={target} rel={target === '_blank' ? 'noreferrer' : undefined} className={sharedClass}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={sharedClass}>
      {content}
    </button>
  );
};

export const BreadcrumbPill: React.FC<{
  items: { label: string; onClick?: () => void }[];
  dark?: boolean;
}> = ({ items, dark = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 4 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, delay: 0.16, ease: EASE_OUT }}
    className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-[12px] font-medium ${
      dark
        ? 'bg-white/15 backdrop-blur-md text-white/90 border border-white/15'
        : 'bg-black/5 text-[#171A16]/75 border border-black/10'
    }`}
  >
    {items.map((item, idx) => (
      <React.Fragment key={item.label}>
        {idx > 0 && <span className="opacity-45">/</span>}
        {item.onClick ? (
          <button
            type="button"
            onClick={item.onClick}
            className="hover:opacity-100 opacity-75 transition-opacity cursor-pointer"
          >
            {item.label}
          </button>
        ) : (
          <span>{item.label}</span>
        )}
      </React.Fragment>
    ))}
  </motion.div>
);

import React, { type KeyboardEvent, type ReactNode } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, PlayCircle } from 'lucide-react';

export interface CardBadge {
  label: string;
  tone?: 'accent' | 'success' | 'neutral';
}

interface ContentCardProps {
  image: string;
  title: string;
  description: string;
  eyebrow: string;
  badges?: CardBadge[];
  topRightBadge?: ReactNode;
  children?: ReactNode;
  primaryLabel?: string;
  secondaryLabel?: string;
  onCardClick?: () => void;
  onPrimaryAction?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  onSecondaryAction?: (event?: React.MouseEvent<HTMLButtonElement>) => void;
  imageAlt?: string;
  showOverlay?: boolean;
  overlayLabel?: string;
  className?: string;
  primaryIcon?: ReactNode;
  secondaryIcon?: ReactNode;
  layout?: boolean;
  initial?: object;
  animate?: object;
  exit?: object;
  transition?: object;
}

const toneClassMap: Record<NonNullable<CardBadge['tone']>, string> = {
  accent: 'bg-secondary-container/90 text-slate-950',
  success: 'bg-emerald-500/90 text-white',
  neutral: 'bg-slate-950/80 text-white',
};

export default function ContentCard({
  image,
  title,
  description,
  eyebrow,
  badges = [],
  topRightBadge,
  children,
  primaryLabel,
  secondaryLabel,
  onCardClick,
  onPrimaryAction,
  onSecondaryAction,
  imageAlt = title,
  showOverlay = false,
  overlayLabel,
  className = '',
  primaryIcon,
  secondaryIcon,
  layout = false,
  initial,
  animate,
  exit,
  transition,
}: ContentCardProps) {
  const handleCardKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onCardClick?.();
    }
  };

  const cardContent = (
    <motion.article
      layout={layout}
      initial={initial}
      animate={animate}
      exit={exit}
      transition={transition}
      whileHover={{ y: -6, scale: 1.01 }}
      role={onCardClick ? 'button' : undefined}
      tabIndex={onCardClick ? 0 : undefined}
      onClick={onCardClick}
      onKeyDown={onCardClick ? handleCardKeyDown : undefined}
      className={`group flex h-full flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-[0_12px_40px_rgba(0,32,104,0.06)] transition-all duration-300 hover:border-primary/20 hover:shadow-[0_20px_50px_rgba(0,32,104,0.12)] focus:outline-none focus:ring-2 focus:ring-primary/20 ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
        <img
          src={image}
          alt={imageAlt}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {badges.map((badge, idx) => (
            <span
              key={`${badge.label}-${idx}`}
              className={`rounded-full px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] ${toneClassMap[badge.tone || 'neutral']}`}
            >
              {badge.label}
            </span>
          ))}
        </div>

        {topRightBadge ? (
          <div className="absolute right-3 top-3 rounded-full border border-white/20 bg-white/90 px-2.5 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-slate-900 shadow-sm">
            {topRightBadge}
          </div>
        ) : null}

        {showOverlay ? (
          <div className="absolute inset-0 flex items-center justify-center bg-slate-950/70 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            <div className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm">
              <PlayCircle className="h-4 w-4" />
              {overlayLabel || 'Explore'}
            </div>
          </div>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="mb-3">
          <span className="text-[10px] font-black uppercase tracking-[0.24em] text-primary/80">
            {eyebrow}
          </span>
          <h3 className="mt-2 font-display text-lg font-black leading-snug text-slate-900 transition-colors duration-200 group-hover:text-primary">
            {title}
          </h3>
        </div>

        <p className="font-sans text-sm leading-relaxed text-slate-600">
          {description}
        </p>

        {children ? <div className="mt-4">{children}</div> : null}

        {(primaryLabel || secondaryLabel) ? (
          <div className="mt-6 flex flex-wrap items-center gap-2 pt-2">
            {secondaryLabel ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSecondaryAction?.(e);
                }}
                className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-slate-600 transition-all duration-200 hover:border-primary/20 hover:bg-primary/5 hover:text-primary"
              >
                {secondaryIcon ?? <ArrowRight className="h-3.5 w-3.5" />}
                {secondaryLabel}
              </button>
            ) : null}

            {primaryLabel ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onPrimaryAction?.(e);
                }}
                className="flex items-center gap-1.5 rounded-full bg-primary px-3.5 py-2 text-[11px] font-black uppercase tracking-[0.16em] text-white transition-all duration-200 hover:bg-primary-container"
              >
                {primaryIcon ?? <ArrowRight className="h-3.5 w-3.5" />}
                {primaryLabel}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </motion.article>
  );

  return cardContent;
}

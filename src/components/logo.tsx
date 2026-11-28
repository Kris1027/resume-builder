import { useId } from 'react';
import {
    BRAND_GRADIENT,
    LOCKUP_BASELINE,
    LOCKUP_GAP,
    MARK_LINES,
    MARK_PAGE,
    MARK_SIZE,
    MARK_TILE_RADIUS,
} from '@/lib/brand';
import { WORDMARK } from '@/lib/brand-wordmark';
import { SEO_DEFAULTS } from '@/lib/seo';
import { cn } from '@/lib/utils';

const LOCKUP_WIDTH = Math.ceil(MARK_SIZE + LOCKUP_GAP + WORDMARK.width);

type LogoProps = {
    /** `lockup` adds the wordmark, drawn in `currentColor`; `mark` is the square tile alone. */
    variant?: 'lockup' | 'mark';
    /** Size it by height (`h-8`); the width follows the aspect ratio. */
    className?: string;
};

/** The Charter logo, inline so the wordmark follows the text colour. Fixed colours otherwise. */
export const Logo = ({ variant = 'lockup', className }: LogoProps) => {
    const gradientId = useId();
    const width = variant === 'lockup' ? LOCKUP_WIDTH : MARK_SIZE;

    return (
        <svg
            viewBox={`0 0 ${width} ${MARK_SIZE}`}
            role='img'
            aria-label={SEO_DEFAULTS.siteName}
            className={cn('block w-auto shrink-0', className)}
        >
            <defs>
                <linearGradient id={gradientId} x1='0' y1='0' x2='1' y2='1'>
                    {BRAND_GRADIENT.map((color, i) => (
                        <stop
                            key={color}
                            offset={i / (BRAND_GRADIENT.length - 1)}
                            stopColor={color}
                        />
                    ))}
                </linearGradient>
            </defs>
            <rect
                width={MARK_SIZE}
                height={MARK_SIZE}
                rx={MARK_TILE_RADIUS}
                fill={`url(#${gradientId})`}
            />
            <path
                d={MARK_PAGE.d}
                fill='none'
                stroke='white'
                strokeWidth={MARK_PAGE.strokeWidth}
                strokeLinecap='round'
                strokeLinejoin='round'
            />
            {MARK_LINES.map((line) => (
                <rect
                    key={line.y}
                    x={line.x}
                    y={line.y}
                    width={line.width}
                    height={line.height}
                    rx={line.height / 2}
                    fill='white'
                    opacity={line.opacity}
                />
            ))}
            {variant === 'lockup' && (
                <path
                    transform={`translate(${MARK_SIZE + LOCKUP_GAP} ${LOCKUP_BASELINE})`}
                    d={WORDMARK.d}
                    fill='currentColor'
                />
            )}
        </svg>
    );
};

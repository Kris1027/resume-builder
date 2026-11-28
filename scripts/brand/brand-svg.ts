// SVG markup for every logo asset, built from the shared geometry in src/lib/brand.ts.
import {
    BRAND_GRADIENT,
    LOCKUP_BASELINE,
    LOCKUP_GAP,
    MARK_LINES,
    MARK_PAGE,
    MARK_SIZE,
    MARK_TILE_RADIUS,
} from '../../src/lib/brand.ts';
import type { OutlinedText } from './outline-text.ts';

const gradient = (id: string) =>
    `<linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1">${BRAND_GRADIENT.map(
        (color, i) => `<stop offset="${i / (BRAND_GRADIENT.length - 1)}" stop-color="${color}"/>`,
    ).join('')}</linearGradient>`;

const glyph = () =>
    [
        `<path d="${MARK_PAGE.d}" fill="none" stroke="#fff" stroke-width="${MARK_PAGE.strokeWidth}" stroke-linecap="round" stroke-linejoin="round"/>`,
        ...MARK_LINES.map(
            (line) =>
                `<rect x="${line.x}" y="${line.y}" width="${line.width}" height="${line.height}" rx="${line.height / 2}" fill="#fff"${line.opacity < 1 ? ` opacity="${line.opacity}"` : ''}/>`,
        ),
    ].join('');

type MarkOptions = {
    /** Square corners, for icons the platform masks itself (iOS, Android maskable). */
    fullBleed?: boolean;
    /** Shrinks the glyph about the centre, to keep it inside a maskable icon's safe zone. */
    glyphScale?: number;
};

/** The mark's elements in a 64 unit box, without the outer <svg>. */
export const markBody = ({ fullBleed = false, glyphScale = 1 }: MarkOptions = {}) => {
    const c = MARK_SIZE / 2;
    const transform =
        glyphScale === 1
            ? ''
            : ` transform="translate(${c} ${c}) scale(${glyphScale}) translate(${-c} ${-c})"`;
    return [
        `<defs>${gradient('charter-mark')}</defs>`,
        `<rect width="${MARK_SIZE}" height="${MARK_SIZE}"${fullBleed ? '' : ` rx="${MARK_TILE_RADIUS}"`} fill="url(#charter-mark)"/>`,
        `<g${transform}>${glyph()}</g>`,
    ].join('');
};

const svg = (width: number, height: number, body: string, size?: { w: number; h: number }) =>
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${size?.w ?? width}" height="${size?.h ?? height}">${body}</svg>\n`;

export const markSvg = (options: MarkOptions & { size?: number } = {}) =>
    svg(MARK_SIZE, MARK_SIZE, markBody(options), {
        w: options.size ?? MARK_SIZE,
        h: options.size ?? MARK_SIZE,
    });

export const lockupWidth = (wordmark: OutlinedText) =>
    Math.ceil(MARK_SIZE + LOCKUP_GAP + wordmark.width);

export const lockupSvg = (wordmark: OutlinedText, ink: string) =>
    svg(
        lockupWidth(wordmark),
        MARK_SIZE,
        `<title>Charter</title>${markBody()}<path transform="translate(${MARK_SIZE + LOCKUP_GAP} ${LOCKUP_BASELINE})" d="${wordmark.d}" fill="${ink}"/>`,
    );

type OgText = { wordmark: OutlinedText; tagline: OutlinedText; chips: OutlinedText[] };

/** The 1200 by 630 social card: the lockup, the tagline and the selling points as chips. */
export const ogSvg = ({ wordmark, tagline, chips }: OgText) => {
    const left = 96;
    const markSize = 132;
    const markTop = 150;
    const scale = markSize / MARK_SIZE;
    const lockup = `<g transform="translate(${left} ${markTop}) scale(${scale})">${markBody()}<path transform="translate(${MARK_SIZE + LOCKUP_GAP} ${LOCKUP_BASELINE})" d="${wordmark.d}" fill="#fafafa"/></g>`;
    const taglineTop = markTop + markSize + 78;
    const chipHeight = 56;
    const chipPadding = 26;
    const chipTop = taglineTop + 50;
    let x = left;
    const chipMarkup = chips
        .map((chip) => {
            const width = chip.width + chipPadding * 2;
            const markup = `<rect x="${x}" y="${chipTop}" width="${width}" height="${chipHeight}" rx="${chipHeight / 2}" fill="#7f22fe" fill-opacity="0.22"/><path transform="translate(${x + chipPadding} ${chipTop + chipHeight / 2 + chip.capHeight / 2})" d="${chip.d}" fill="#d8ccff"/>`;
            x += width + 16;
            return markup;
        })
        .join('');
    return svg(
        1200,
        630,
        [
            `<defs><radialGradient id="glow" cx="0.85" cy="0.1" r="0.9"><stop offset="0" stop-color="#4f39f6" stop-opacity="0.45"/><stop offset="1" stop-color="#4f39f6" stop-opacity="0"/></radialGradient></defs>`,
            `<rect width="1200" height="630" fill="#0b0a16"/>`,
            `<rect width="1200" height="630" fill="url(#glow)"/>`,
            lockup,
            `<path transform="translate(${left} ${taglineTop})" d="${tagline.d}" fill="#a1a1aa"/>`,
            chipMarkup,
        ].join(''),
    );
};

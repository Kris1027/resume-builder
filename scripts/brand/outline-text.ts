// Outlines text from the self-hosted Space Grotesk variable font into SVG path data, so the
// wordmark and the OG image text look the same where web fonts never load (GitHub, social cards).
import { join, resolve } from 'node:path';
import { openSync, type Font, type FontCollection } from 'fontkit';

const FONT_PATH = join(
    resolve(import.meta.dirname, '../..'),
    'public/fonts/space-grotesk-variable.woff2',
);

// fontkit internals the weight patch below needs (not in @types/fontkit).
type Point = { endContour: boolean; copy: () => Point };
type DecodedGlyph = { numberOfContours: number; points: Point[] };
type InternalGlyph = {
    _decode: () => DecodedGlyph | null;
    _weightPatched?: boolean;
};
type InternalFont = Omit<Font, 'getGlyph'> & {
    _transformedGlyphs?: unknown;
    variationCoords?: number[];
    getGlyph: (id: number, characters?: number[]) => InternalGlyph;
    _variationProcessor: { transformPoints: (id: number, points: Point[]) => void };
};

const asFont = (font: Font | FontCollection) => {
    if (!('layout' in font)) throw new Error(`${FONT_PATH} is a font collection`);
    return font as unknown as InternalFont;
};

// fontkit 2.0.4 drops weight variations on WOFF2 outlines: `getVariation` cannot reopen the
// compressed stream, and WOFF2 glyphs skip the gvar deltas. So reuse the default instance's
// decoded glyf table and apply the deltas to each simple glyph ourselves. The four phantom
// points only move metrics, which HVAR already varies, so placeholders stand in for them.
const openAtWeight = (weight: number) => {
    const base = asFont(openSync(FONT_PATH));
    base.layout('C');
    const font = asFont(openSync(FONT_PATH));
    font._transformedGlyphs = base._transformedGlyphs;
    font.variationCoords = [weight];
    const getGlyph = font.getGlyph.bind(font);
    font.getGlyph = (id, characters) => {
        const glyph = getGlyph(id, characters);
        if (glyph._weightPatched) return glyph;
        glyph._weightPatched = true;
        const decode = glyph._decode.bind(glyph);
        let varied: DecodedGlyph | null | undefined;
        glyph._decode = () => {
            if (varied !== undefined) return varied;
            const source = decode();
            if (!source || source.numberOfContours <= 0) return (varied = source);
            const points = source.points.map((point) => point.copy());
            const phantoms = [0, 1, 2, 3].map(() =>
                Object.assign(points[0].copy(), { endContour: true }),
            );
            font._variationProcessor.transformPoints(id, [...points, ...phantoms]);
            return (varied = Object.assign(Object.create(Object.getPrototypeOf(source)), source, {
                points,
            }) as DecodedGlyph);
        };
        return glyph;
    };
    return font;
};

const round = (d: string) =>
    d.replace(/-?\d*\.\d+/g, (n) => String(Math.round(Number(n) * 10) / 10));

export type OutlinedText = {
    /** Path data with the baseline at y = 0 and the text starting at x = 0. */
    d: string;
    width: number;
    capHeight: number;
};

/** Outlines `text` at `size` units, tracking in em (negative tightens). */
export const outlineText = (
    text: string,
    { size, weight, tracking = 0 }: { size: number; weight: number; tracking?: number },
): OutlinedText => {
    const font = openAtWeight(weight);
    const scale = size / font.unitsPerEm;
    const run = font.layout(text);
    const parts: string[] = [];
    let x = 0;
    run.glyphs.forEach((glyph, i) => {
        parts.push(glyph.path.scale(scale, -scale).translate(x, 0).toSVG());
        x += run.positions[i].xAdvance * scale;
        if (i < run.glyphs.length - 1) x += tracking * size;
    });
    return {
        d: round(parts.join('')),
        width: Math.round(x * 10) / 10,
        capHeight: font.capHeight * scale,
    };
};

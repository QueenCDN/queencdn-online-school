/** Escape HTML special characters */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/**
 * Turn *word* into a highlighter mark: "Learn a *skill.*" → Learn a <span class="mark">skill.</span>
 * Use with set:html.
 */
export const renderMarks = (s: string) => esc(s).replace(/\*([^*]+)\*/g, '<span class="mark">$1</span>');

/** Plain text without the marks (for titles and meta) */
export const stripMarks = (s: string) => s.replace(/\*/g, '');

/** €1,190 */
export const eur = (n: number) => `€${n.toLocaleString('en-US')}`;

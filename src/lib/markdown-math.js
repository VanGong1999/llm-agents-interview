const MATH_PATTERN = /\\\[([\s\S]*?)\\\]|\$\$([\s\S]*?)\$\$|\\\(([\s\S]*?)\\\)|(?<!\\)\$([^$\n]+?)(?<!\\)\$/g;

function escapeHtml(value) {
  return value.replace(/[&<>\"]/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[character]);
}

/**
 * Protect TeX delimiters before marked parses Markdown. Marked treats the
 * backslash in `\[` and `\(` as an escape, so MathJax would otherwise never
 * receive the delimiters in the generated HTML.
 */
export function protectMath(source) {
  const tokens = [];
  const protectedSource = source.replace(MATH_PATTERN, (match, displayBracket, displayDollar, inlineParen, inlineDollar) => {
    const display = displayBracket ?? displayDollar;
    const body = display ?? inlineParen ?? inlineDollar;
    const markup = display !== undefined ? `\\[${body}\\]` : `\\(${body}\\)`;
    const token = `MATHJAX_PLACEHOLDER_${tokens.length}`;
    tokens.push({ token, markup: escapeHtml(markup) });
    return token;
  });
  return { source: protectedSource, tokens };
}

export function restoreMath(html, tokens) {
  return tokens.reduce((output, { token, markup }) => output.replaceAll(token, markup), html);
}

import assert from 'node:assert/strict';
import { marked } from 'marked';
import { protectMath, restoreMath } from '../src/lib/markdown-math.js';

const source = [
  '行内公式：\\(x^2 + y^2\\)。',
  '',
  '\\[\\mathcal{L}(\\phi)=\\log\\sigma(r_w-r_l)\\]',
  '',
  '$$A = \\frac{r - \\mu}{\\sigma}$$',
].join('\\n');

const { source: protectedSource, tokens } = protectMath(source);
assert.equal(tokens.length, 3, 'expected three math expressions to be protected');
assert(!protectedSource.includes('\\mathcal'), 'marked input should not receive raw TeX');

const html = restoreMath(marked.parse(protectedSource), tokens);
assert(html.includes('\\(x^2 + y^2\\)'), 'inline TeX delimiter should survive Markdown parsing');
assert(html.includes('\\[\\mathcal{L}(\\phi)'), 'display TeX delimiter should survive Markdown parsing');
assert(html.includes('\\[A = \\frac'), 'dollar display delimiter should be normalized to display TeX');
assert(!html.includes('MATHJAX_PLACEHOLDER'), 'all math placeholders should be restored');

console.log('Math protection checks passed.');

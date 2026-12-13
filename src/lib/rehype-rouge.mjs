import { execFileSync } from 'node:child_process';
import { fromHtml } from 'hast-util-from-html';
import { visit } from 'unist-util-visit';

const cache = new Map();

function textContent(node) {
  if (node.type === 'text') return node.value;
  if (!node.children) return '';
  return node.children.map(textContent).join('');
}

function highlight(blocks) {
  const keys = blocks.map((block) => `${block.lang}\u0000${block.code}`);
  const missing = [];
  const seen = new Set();

  keys.forEach((key, i) => {
    if (cache.has(key) || seen.has(key)) return;
    seen.add(key);
    missing.push({ key, lang: blocks[i].lang, code: blocks[i].code });
  });

  if (missing.length > 0) {
    const input = JSON.stringify(
      missing.map(({ lang, code }) => ({ lang, code })),
    );

    let stdout;
    try {
      stdout = execFileSync(process.env.ROUGE_RUBY || 'ruby', ['scripts/highlight.rb'], {
        cwd: process.cwd(),
        input,
        encoding: 'utf8',
        maxBuffer: 32 * 1024 * 1024,
      });
    } catch (error) {
      const stderr = error.stderr?.toString().trim();
      throw new Error(
        `4D syntax highlighting failed. Install Ruby with the rouge gem (see README).${
          stderr ? `\n\n${stderr}` : ''
        }`,
      );
    }

    const highlighted = JSON.parse(stdout);
    missing.forEach((item, i) => {
      cache.set(item.key, highlighted[i]?.html ?? '');
    });
  }

  return keys.map((key) => cache.get(key));
}

export function rehypeRouge() {
  return (tree) => {
    const blocks = [];

    visit(tree, 'element', (node, index, parent) => {
      if (node.tagName !== 'pre' || !parent || typeof index !== 'number') return;

      const code = node.children?.find(
        (child) => child.type === 'element' && child.tagName === 'code',
      );
      if (!code) return;

      const classes = code.properties?.className ?? [];
      const languageClass = classes.find((name) => name.startsWith('language-'));
      const lang = languageClass
        ? languageClass.slice('language-'.length)
        : 'plaintext';

      blocks.push({
        index,
        parent,
        lang,
        code: textContent(code),
      });
    });

    if (blocks.length === 0) return;

    const highlighted = highlight(blocks);

    blocks.forEach((block, i) => {
      const html = highlighted[i];
      if (!html) return;

      const fragment = fromHtml(html, { fragment: true });
      const figure = fragment.children.find(
        (child) => child.type === 'element' && child.tagName === 'figure',
      );
      if (figure) block.parent.children[block.index] = figure;
    });
  };
}

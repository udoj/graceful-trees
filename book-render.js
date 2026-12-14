(() => {
  if (typeof window.markdownit !== 'function') return;

  const markdown = window.markdownit({ html: false });

  function escaped(source, position) {
    let backslashes = 0;
    while (position > 0 && source[--position] === '\\') backslashes++;
    return backslashes % 2 === 1;
  }

  function closingDelimiter(source, start, close) {
    for (let end = source.indexOf(close, start); end >= 0; end = source.indexOf(close, end + close.length)) {
      if (escaped(source, end)) continue;
      if (close === '$' && (
        source[end + 1] === '$' || /\s/.test(source[end - 1] || '') || /\d/.test(source[end + 1] || '')
      )) return -1;
      return end;
    }
    return -1;
  }

  function inlineMath(state, silent) {
    const source = state.src.slice(0, state.posMax);
    const start = state.pos;
    let open;
    let close;
    if (source.startsWith('\\(', start)) [open, close] = ['\\(', '\\)'];
    else if (source.startsWith('\\[', start)) [open, close] = ['\\[', '\\]'];
    else if (source.startsWith('$$', start)) open = close = '$$';
    else if (source[start] === '$' && source[start - 1] !== '$' && !/\s/.test(source[start + 1] || ' ')) {
      open = close = '$';
    } else return false;

    const contentStart = start + open.length;
    const end = closingDelimiter(source, contentStart, close);
    if (end === -1 || !source.slice(contentStart, end).trim()) return false;
    if (!silent) {
      const token = state.push('book_math', 'span', 0);
      token.content = source.slice(contentStart, end);
      token.meta = { display: open === '$$' || open === '\\[', raw: source.slice(start, end + close.length) };
    }
    state.pos = end + close.length;
    return true;
  }

  function blockMath(state, startLine, endLine, silent) {
    if (state.sCount[startLine] - state.blkIndent >= 4) return false;
    const line = index => state.src.slice(state.bMarks[index] + state.tShift[index], state.eMarks[index]);
    const first = line(startLine);
    const open = first.startsWith('$$') ? '$$' : first.startsWith('\\[') ? '\\[' : null;
    if (!open) return false;
    const close = open === '$$' ? '$$' : '\\]';

    const parts = [];
    for (let index = startLine; index < endLine; index++) {
      const text = index === startLine ? first.slice(open.length) : line(index);
      const end = closingDelimiter(text, 0, close);
      if (end >= 0) {
        if (text.slice(end + close.length).trim()) return false;
        parts.push(text.slice(0, end));
        const content = parts.join('\n').trim();
        if (!content) return false;
        if (!silent) {
          const token = state.push('book_math', 'span', 0);
          token.block = true;
          token.map = [startLine, index + 1];
          token.content = content;
          token.meta = { display: true, raw: open + parts.join('\n') + close };
          state.line = index + 1;
        }
        return true;
      }
      parts.push(text);
    }
    return false;
  }

  markdown.inline.ruler.before('escape', 'book_math', inlineMath);
  markdown.block.ruler.before('fence', 'book_math', blockMath, {
    alt: ['paragraph', 'reference', 'blockquote', 'list']
  });
  markdown.renderer.rules.book_math = (tokens, index) => {
    const token = tokens[index];
    if (window.katex) {
      try {
        return window.katex.renderToString(token.content, {
          displayMode: token.meta.display, trust: false, strict: 'ignore', maxExpand: 500, maxSize: 50
        });
      } catch {
        // A malformed expression remains readable with its original delimiters.
      }
    }
    return markdown.utils.escapeHtml(token.meta.raw);
  };

  function fragment(html) {
    const template = document.createElement('template');
    template.innerHTML = html;
    return template.content;
  }

  function renderLegacy(element) {
    const hasMarkup = text => /[$\x60*_[\\\n]|^\s*(?:[>#+-]|\d+[.)])\s/.test(text);
    if (element.matches('p') && element.childElementCount === 0) {
      const source = element.textContent;
      if (!hasMarkup(source)) return;
      const content = fragment(markdown.render(source));
      if (content.childElementCount === 1 && content.firstElementChild.matches('p')) {
        element.replaceChildren(...content.firstElementChild.childNodes);
      } else {
        element.replaceWith(content);
      }
      return;
    }

    // Preserve existing links, emphasis, lists and signature markup.
    const walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        return parent.closest('p, li, dd') === element && !parent.closest('a, code, pre, .katex')
          && hasMarkup(node.data) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    for (const node of textNodes) node.replaceWith(fragment(markdown.renderInline(node.data)));
  }

  for (const entry of document.querySelectorAll('.pages > article')) {
    if (entry.hasAttribute('data-book-rendered')) continue;
    const body = entry.querySelector(':scope > .entry-markdown');
    for (const element of entry.querySelectorAll('p, li, dd')) {
      if (!element.closest('.entry-markdown')) renderLegacy(element);
    }
    if (body) {
      body.replaceChildren(fragment(markdown.render(body.textContent)));
      body.dataset.rendered = '';
    }
    for (const table of entry.querySelectorAll('table')) {
      const wrapper = document.createElement('div');
      wrapper.className = 'entry-table';
      table.replaceWith(wrapper);
      wrapper.append(table);
    }
  }
})();

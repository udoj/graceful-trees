// Build with Node 24 and jsdom 29.1.1. An isolated npm install can be supplied via NODE_PATH.
const { readFileSync, writeFileSync } = require('node:fs');
const { resolve } = require('node:path');
const { JSDOM } = require('jsdom');

const root = resolve(__dirname, '..');
const read = name => readFileSync(resolve(root, name), 'utf8');
const original = read('index.html').replace(/<!--parallel-->[\s\S]*?<!--original-->([\s\S]*?)<!--translation-->[\s\S]*?<!--endparallel-->/g, '$1').replace(/<section class="book-replies"[\s\S]*?<\/section>/g, '');
const articles = /(<article id="([^"]+)"[^>]*>)([\s\S]*?)(<\/article>)/g;
const sourceTemplate = /<template class="entry-source">([\s\S]*?)<\/template>$/;
const sourceById = new Map();
const decoder = new JSDOM().window.document.createElement('template');
const escape = source => source.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

const unrendered = original.replace(articles, (match, open, id, body, close) => {
  const saved = body.match(sourceTemplate);
  if (saved) {
    decoder.innerHTML = saved[1];
    body = JSON.parse(decoder.content.textContent);
  }
  if (sourceById.has(id)) throw new Error(`Duplicate entry ID: ${id}`);
  sourceById.set(id, body);
  return open.replace(' data-book-rendered=""', '') + body + close;
});

const { window } = new JSDOM(unrendered, { runScripts: 'outside-only' });
const entries = [...window.document.querySelectorAll('.pages > article')];
if (!entries.length || entries.length !== sourceById.size) {
  throw new Error('The HTML entry list does not match the rendered entry list');
}
const before = new Map(entries.map(entry => [entry.id, entry.innerHTML]));
for (const file of [
  'vendor/markdown-it/markdown-it.umd.min.js',
  'vendor/katex/katex.min.js',
  'book-render.js'
]) window.eval(read(file));

const rendered = new Map(entries
  .filter(entry => entry.innerHTML !== before.get(entry.id))
  .map(entry => [entry.id, entry.innerHTML]));
const result = unrendered.replace(articles, (match, open, id, body, close) => {
  if (!rendered.has(id)) return match;
  const source = escape(JSON.stringify(sourceById.get(id)));
  return open.slice(0, -1) + ' data-book-rendered="">' + rendered.get(id) +
    `<template class="entry-source">${source}</template>` + close;
});

writeFileSync(resolve(root, 'index.html'), result);
const formulas = window.document.querySelectorAll('.pages .katex').length;
console.log(`Prepared ${entries.length} entries and ${formulas} equations in the HTML.`);
require('./replies.cjs');

require('./parallel.cjs');
require('./number-book.cjs');
require('./record-reactions.cjs');
if (require.main === module) require('./refresh-summary.cjs');

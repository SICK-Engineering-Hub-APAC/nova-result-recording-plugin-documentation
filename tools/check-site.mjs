import assert from 'node:assert/strict';
import {existsSync, readFileSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {parse} from 'parse5';

const root = path.resolve('usage-manual');
const pages = readdirSync(root).filter(name => name.endsWith('.html'));
const base = 'https://sick-engineering-hub-apac.github.io/nova-result-recording-plugin-documentation/usage-manual/';
const documents = new Map();
const elements = node => [node, ...(node.childNodes ?? []).flatMap(elements)];
const attribute = (node, name) => node.attrs?.find(item => item.name === name)?.value;
for (const name of pages) {
  const errors = [];
  const source = readFileSync(path.join(root, name), 'utf8');
  const nodes = elements(parse(source, {onParseError: error => errors.push(error)}));
  assert.equal(errors.length, 0, `${name}: ${JSON.stringify(errors)}`);
  assert.equal(nodes.filter(node => node.tagName === 'h1').length, 1, `${name}: one h1 required`);
  assert.equal(attribute(nodes.find(node => node.tagName === 'html'), 'lang'), 'en');
  assert.equal(attribute(nodes.find(node => node.tagName === 'link' && attribute(node, 'rel') === 'canonical'), 'href'), base + name);
  assert(source.includes('Nova Result Recording 1.0.0 | User manual 1.0.0'), `${name}: version footer`);
  const ids = nodes.map(node => attribute(node, 'id')).filter(Boolean);
  assert.equal(new Set(ids).size, ids.length, `${name}: duplicate IDs`);
  for (const image of nodes.filter(node => node.tagName === 'img')) assert(attribute(image, 'alt'), `${name}: image needs alt text`);
  documents.set(name, {nodes, ids});
}
let links = 0;
for (const [name, document] of documents) {
  for (const node of document.nodes) {
    for (const key of ['href', 'src']) {
      const target = attribute(node, key);
      if (!target || /^(https?:|mailto:)/.test(target)) continue;
      const [file, fragment] = target.split('#');
      const resolved = path.resolve(root, file || name);
      assert(resolved.startsWith(root + path.sep), `${name}: path escapes manual: ${target}`);
      assert(existsSync(resolved), `${name}: missing ${target}`);
      if (fragment) assert(documents.get(file || name)?.ids.includes(fragment), `${name}: missing anchor ${target}`);
      links++;
    }
  }
}
console.log(`PASS: ${pages.length} HTML pages, ${links} local links/assets, anchors, image alt text, canonical URLs and versions.`);
import sharp from 'sharp';
import {readFileSync, writeFileSync, readdirSync} from 'node:fs';
import {parse} from 'parse5';

const root = 'usage-manual';
const dimensions = new Map();
for (let number = 1; number <= 11; number++) {
  const original = `assets/screenshots/screenshot-${number}.png`;
  const metadata = await sharp(`${root}/${original}`).metadata();
  const left = [9, 10].includes(number) ? 1725 : 1790;
  if ([1, 8].includes(number)) {
    dimensions.set(original, {src: original, width: metadata.width, height: metadata.height});
    continue;
  }
  const panel = original.replace('.png', '-panel.png');
  const width = metadata.width - left - 8;
  const height = metadata.height - 132;
  await sharp(`${root}/${original}`).extract({left, top: 105, width, height}).png().toFile(`${root}/${panel}`);
  dimensions.set(original, {src: panel, width, height});
  dimensions.set(panel, {src: panel, width, height});
}
const elements = node => [node, ...(node.childNodes ?? []).flatMap(elements)];
for (const name of readdirSync(root).filter(file => file.endsWith('.html'))) {
  let html = readFileSync(`${root}/${name}`, 'utf8');
  const nodes = elements(parse(html, {sourceCodeLocationInfo: true}));
  const images = nodes.filter(node => node.tagName === 'img').reverse();
  for (const image of images) {
    const source = image.attrs.find(attribute => attribute.name === 'src');
    const size = dimensions.get(source?.value);
    if (!size) continue;
    for (const key of ['src', 'width', 'height']) image.attrs.find(attribute => attribute.name === key).value = String(size[key]);
    const tag = `<img ${image.attrs.map(attribute => `${attribute.name}="${attribute.value.replaceAll('&', '&amp;').replaceAll('"', '&quot;')}"`).join(' ')}>`;
    html = html.slice(0, image.sourceCodeLocation.startOffset) + tag + html.slice(image.sourceCodeLocation.endOffset);
  }
  writeFileSync(`${root}/${name}`, html);
}
console.log('Prepared nine panel crops and synchronized image dimensions. Original screenshots retained.');
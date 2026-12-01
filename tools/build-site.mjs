import {cpSync, mkdirSync, rmSync, writeFileSync} from 'node:fs';

rmSync('_site', {recursive: true, force: true});
mkdirSync('_site', {recursive: true});
cpSync('usage-manual', '_site/usage-manual', {recursive: true});
cpSync('index.html', '_site/index.html');
writeFileSync('_site/.nojekyll', '');
console.log('Built _site/ with the manual at usage-manual/index.html.');
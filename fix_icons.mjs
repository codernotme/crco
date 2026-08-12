import fs from 'fs';
import path from 'path';

function getFiles(dir) {
  const files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const res = path.resolve(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...getFiles(res));
    } else if (res.endsWith('.ts') || res.endsWith('.tsx')) {
      files.push(res);
    }
  }
  return files;
}

function run() {
  const files = getFiles('.');
  for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // Fix `<IconName / className="...">` -> `<IconName className="..." />`
    content = content.replace(/\s*\/\s*className="h-5 w-5">/g, ' className="h-5 w-5" />');
    content = content.replace(/\s*\/\s*className="h-4 w-4 animate-spin">/g, ' className="h-4 w-4 animate-spin" />');

    // Fix `LinkIcon` back to `Link` if it was from `next/link`
    // Wait, the script replaced `<Link href...>` with `<LinkIcon href...>`. We should revert that.
    content = content.replace(/<LinkIcon(\s+href[^>]*>)/g, '<Link$1');
    content = content.replace(/<\/LinkIcon>/g, '</Link>');
    
    // Fix `render={<LinkIcon href="/about" className="h-5 w-5" />}` back to `render={<Link href="/about" />}` 
    // or maybe `render={<Link href="/about" passHref>...`
    // Looking at the original: `render={<Link href="/about" />}`
    content = content.replace(/<LinkIcon\s+href="([^"]+)"\s*className="[^"]+"\s*\/>/g, '<Link href="$1" />');

    if (content !== originalContent) {
      fs.writeFileSync(file, content);
      console.log(`Fixed ${file}`);
    }
  }
}
run();

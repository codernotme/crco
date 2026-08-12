import fs from 'fs';
import path from 'path';

const iconMap = {
  'Wallet': 'WalletIcon',
  'SignOut': 'ArrowLeftOnRectangleIcon',
  'XIcon': 'XMarkIcon',
  'CaretDownIcon': 'ChevronDownIcon',
  'CheckIcon': 'CheckIcon',
  'CaretUpIcon': 'ChevronUpIcon',
  'CaretRightIcon': 'ChevronRightIcon',
  'Check': 'CheckIcon',
  'Copy': 'DocumentDuplicateIcon',
  'Star': 'StarIcon',
  'ArrowRight': 'ArrowRightIcon',
  'Quotes': 'ChatBubbleBottomCenterTextIcon',
  'Lock': 'LockClosedIcon',
  'Fire': 'FireIcon',
  'ArrowsLeftRight': 'ArrowsRightLeftIcon',
  'Clock': 'ClockIcon',
  'Lightning': 'BoltIcon',
  'ArrowsClockwise': 'ArrowPathIcon',
  'Spinner': 'ArrowPathIcon',
  'TrendUp': 'ArrowTrendingUpIcon',
  'Link': 'LinkIcon',
  'Stack': 'Square3Stack3DIcon',
  'Sparkle': 'SparklesIcon',
  'PaperPlane': 'PaperAirplaneIcon',
  'ShieldCheck': 'ShieldCheckIcon',
  'CurrencyDollar': 'CurrencyDollarIcon',
  'Shield': 'ShieldCheckIcon',
  'Globe': 'GlobeAltIcon',
  'Cpu': 'CpuChipIcon',
  'CheckCircle': 'CheckCircleIcon',
  'ChartLine': 'ChartBarIcon',
  'Scales': 'ScaleIcon',
  'Code': 'CodeBracketIcon',
  'ArrowUpRight': 'ArrowTopRightOnSquareIcon',
  'PaperPlaneTilt': 'PaperAirplaneIcon',
  'ClockCounterClockwise': 'ClockIcon',
  'MagnifyingGlass': 'MagnifyingGlassIcon',
  'FireSimple': 'FireIcon',
};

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

async function run() {
  const files = getFiles('.');
  for (const file of files) {
    let content = fs.readFileSync(file, 'utf8');
    let hasChanges = false;

    // Remove Phosphor imports
    const phosphorRegex = /import\s+\{([^}]+)\}\s+from\s+['"]@phosphor-icons\/react(\/dist\/ssr)?['"];?\n/g;
    let match;
    let newImports = new Set();
    
    while ((match = phosphorRegex.exec(content)) !== null) {
      hasChanges = true;
      const importedIcons = match[1].split(',').map(i => i.trim()).filter(i => i);
      for (const icon of importedIcons) {
        if (iconMap[icon]) {
          newImports.add(iconMap[icon]);
        }
      }
    }
    
    if (hasChanges) {
      content = content.replace(phosphorRegex, '');
      if (newImports.size > 0) {
        const heroImport = `import { ${Array.from(newImports).join(', ')} } from "@heroicons/react/24/outline";\n`;
        const lastImport = content.lastIndexOf('import ');
        if (lastImport !== -1) {
          const endOfImport = content.indexOf('\n', lastImport);
          content = content.slice(0, endOfImport + 1) + heroImport + content.slice(endOfImport + 1);
        } else {
          content = heroImport + content;
        }
      }

      // Replace JSX tags
      for (const [phosphor, hero] of Object.entries(iconMap)) {
        // Tag with attributes
        const tagRegex = new RegExp(`<${phosphor}\\b([^>]*)>`, 'g');
        content = content.replace(tagRegex, (m, attrs) => {
          let newAttrs = attrs.replace(/size=\{[^}]+\}/, '').replace(/weight="[^"]+"/, '');
          if (phosphor === 'Spinner') {
            newAttrs += ' className="h-4 w-4 animate-spin"';
          } else if (!newAttrs.includes('className=')) {
            newAttrs += ' className="h-5 w-5"';
          }
          return `<${hero}${newAttrs}>`;
        });
        
        // Self closing tags without space
        const tagRegex2 = new RegExp(`<${phosphor}\\s*\\/?>`, 'g');
        content = content.replace(tagRegex2, `<${hero} className="h-5 w-5" />`);
      }
      
      content = content.replace(/<GithubLogo[^>]*>/g, '<span className="font-bold">GH</span>');
      content = content.replace(/<TwitterLogo[^>]*>/g, '<span className="font-bold">X</span>');
      content = content.replace(/<DiscordLogo[^>]*>/g, '<span className="font-bold">DC</span>');

      fs.writeFileSync(file, content);
      console.log(`Updated ${file}`);
    }
  }
}
run();

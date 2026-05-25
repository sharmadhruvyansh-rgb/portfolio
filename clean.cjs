const fs = require('fs');
const path = require('path');
function cleanDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      cleanDir(fullPath);
    } else if (fullPath.endsWith('.tsx') || fullPath.endsWith('.ts')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      const lines = content.split('\n');
      const filtered = lines.filter(l => !l.includes('/home/engine/.bashrc'));
      if (filtered.length !== lines.length) {
        fs.writeFileSync(fullPath, filtered.join('\n'));
        console.log('Cleaned', fullPath);
      }
    }
  }
}
cleanDir('src');

const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const dest = path.join(root, 'www');
const files = ['index.html', 'manifest.json', 'service-worker.js', 'icon-192.png', 'icon-512.png'];

fs.mkdirSync(dest, { recursive: true });

files.forEach(f => {
  const src = path.join(root, f);
  const out = path.join(dest, f);
  if (fs.existsSync(src)) {
    fs.copyFileSync(src, out);
    console.log('copied', f);
  }
});

// copy any top-level assets or folders you may have (images, css, etc.) if present
['assets','images','css','js'].forEach(dir => {
  const srcDir = path.join(root, dir);
  const outDir = path.join(dest, dir);
  if (fs.existsSync(srcDir) && fs.statSync(srcDir).isDirectory()) {
    copyFolderRecursiveSync(srcDir, outDir);
    console.log('copied dir', dir);
  }
});

function copyFolderRecursiveSync(source, target) {
  const files = [];
  // Check if folder needs to be created or integrated
  const targetFolder = path.join(target);
  if (!fs.existsSync(targetFolder)) {
    fs.mkdirSync(targetFolder, { recursive: true });
  }
  // Copy
  if (fs.existsSync(source)) {
    const items = fs.readdirSync(source);
    items.forEach(function (item) {
      const curSource = path.join(source, item);
      const curTarget = path.join(targetFolder, item);
      if (fs.lstatSync(curSource).isDirectory()) {
        copyFolderRecursiveSync(curSource, curTarget);
      } else {
        fs.copyFileSync(curSource, curTarget);
      }
    });
  }
}

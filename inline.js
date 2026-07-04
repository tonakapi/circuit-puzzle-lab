import fs from 'fs';
import path from 'path';

const distPath = './dist';
const htmlPath = path.join(distPath, 'index.html');

if (!fs.existsSync(htmlPath)) {
  console.error('Error: dist/index.html not found. Build the project first.');
  process.exit(1);
}

let html = fs.readFileSync(htmlPath, 'utf8');

// 1. Remove Vite's modulepreload polyfill script tag from HTML (Double check)
const polyfillHtmlRegex = /<script(?: type="module")?>\(function\(\)\{[\s\S]*?modulepreload[\s\S]*?\)\(\);?<\/script>/g;
if (polyfillHtmlRegex.test(html)) {
  html = html.replace(polyfillHtmlRegex, '');
  console.log('Successfully removed polyfill script tag from HTML!');
} else {
  console.log('No polyfill script tag found in raw HTML.');
}

// 2. Remove any remaining modulepreload link tags in HTML
const preloadRegex = /<link rel="modulepreload"[^>]*>/g;
html = html.replace(preloadRegex, '');

// 3. Inline CSS
const cssRegex = /<link rel="stylesheet"[^>]*href="([^"]+)"[^>]*>/g;
let cssMatch;
const cssTagsToReplace = [];

while ((cssMatch = cssRegex.exec(html)) !== null) {
  const fullTag = cssMatch[0];
  const relativePath = cssMatch[1].replace(/^\.\//, ''); 
  const cssFilePath = path.join(distPath, relativePath);

  if (fs.existsSync(cssFilePath)) {
    const cssContent = fs.readFileSync(cssFilePath, 'utf8');
    cssTagsToReplace.push({ tag: fullTag, inline: `<style>${cssContent}</style>` });
  }
}

for (const { tag, inline } of cssTagsToReplace) {
  html = html.replace(tag, () => inline);
}

// 4. Inline JS (and strip the CORS-breaking polyfill from JS content before injection)
const jsRegex = /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/g;
let jsMatch;
const jsTagsToReplace = [];

while ((jsMatch = jsRegex.exec(html)) !== null) {
  const fullTag = jsMatch[0];
  const relativePath = jsMatch[1].replace(/^\.\//, ''); 
  const jsFilePath = path.join(distPath, relativePath);

  if (fs.existsSync(jsFilePath)) {
    let jsContent = fs.readFileSync(jsFilePath, 'utf8');
    
    // Remove the modulepreload polyfill from the very beginning of the JS file content
    const polyfillJsRegex = /\(function\(\)\{[\s\S]*?modulepreload[\s\S]*?\)\(\);?/;
    if (polyfillJsRegex.test(jsContent)) {
      jsContent = jsContent.replace(polyfillJsRegex, '');
      console.log('Successfully removed polyfill function from JS file content!');
    } else {
      console.log('No polyfill function found in JS file content.');
    }
    
    // Escape any </script> tags within the JS content to prevent breaking the HTML parser
    jsContent = jsContent.replace(/<\/script>/g, '<\\/script>');
    
    // Inline it as a standard script (no type="module" to completely bypass CORS)
    jsTagsToReplace.push({ tag: fullTag, inline: `<script>${jsContent}</script>` });
  }
}

for (const { tag, inline } of jsTagsToReplace) {
  html = html.replace(tag, () => inline);
}

fs.writeFileSync(htmlPath, html, 'utf8');
console.log('Successfully inlined all assets and bypassed CORS!');

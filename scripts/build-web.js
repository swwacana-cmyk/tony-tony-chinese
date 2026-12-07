// Membangun folder www/: CSS Tailwind (offline), font Inter, dan index.html
const { execSync } = require('child_process');
const fs = require('fs');
fs.mkdirSync('www/fonts', { recursive: true });
execSync('npx tailwindcss -c tailwind.config.js -i src/tailwind.css -o www/app.css --minify', { stdio: 'inherit' });
fs.copyFileSync('node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2', 'www/fonts/inter-latin-wght-normal.woff2');
fs.copyFileSync('src/index.html', 'www/index.html');
console.log('www/ siap');

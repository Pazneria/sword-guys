// Keep the original game, local development and the source guide available.
// Only the built public entry points move to the new game on the main site.
import { writeFileSync } from 'node:fs';
const routes = [
  ['index.html', '/the-rain-post/', 'The Rain Post'],
  ['wiki/index.html', '/the-rain-post/wiki/', 'The Rain Post player guide'],
];
for (const [file, path, label] of routes) {
  const target = 'https://pazneria.github.io' + path;
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${label} · Pazneria</title>
<link rel="canonical" href="${target}">
<script>location.replace("${target}" + location.search + location.hash)</script>
<noscript><meta http-equiv="refresh" content="0;url=${target}"></noscript>
<style>body{background:#101c2b;color:#fff4d2;font:18px system-ui;text-align:center;margin:20vh auto}a{color:#ffcf70}</style>
</head><body><p><a href="${target}">Continue to ${label} →</a></p></body></html>
`;
  writeFileSync(new URL('../dist/' + file, import.meta.url), html);
}

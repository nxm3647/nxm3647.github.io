import {readFile,writeFile,mkdir,readdir} from 'node:fs/promises';
import {portfolio,resume} from '../src/render.mjs';
const read=(p)=>readFile(new URL(p,import.meta.url),'utf8');
const d=JSON.parse(await read('../data/portfolio.json')),css=await read('../public/style.css'),theme=await read('../public/theme.js');
let app=await read('../public/app.js');app=app.replace("if('serviceWorker'in navigator&&['/','/resume'].includes(location.pathname))navigator.serviceWorker.register('/sw.js').catch(console.warn)",'');
const ico=await readFile(new URL('../public/assets/app-icon.svg',import.meta.url));const folder=new URL('../preview/',import.meta.url);await mkdir(folder,{recursive:true});
const brandFolder=new URL('../public/assets/brands/',import.meta.url),embedded={};
for(const f of await readdir(brandFolder)){const ext=f.split('.').pop(),type=({svg:'image/svg+xml',png:'image/png',jpg:'image/jpeg',jpeg:'image/jpeg'})[ext];if(type)embedded[f]=`data:${type};base64,${(await readFile(new URL(f,brandFolder))).toString('base64')}`}
const inline=(h,initial='')=>h.replace(/<link rel="stylesheet" href="\/style\.css[^"]*">/,`<style>${css}</style>`).replace('<script src="/theme.js"></script>',`<script>${initial?`document.documentElement.dataset.theme=${JSON.stringify(initial)};`:theme}</script>`).replace('<script src="/app.js" defer></script>',`<script>${app}</script>`).replace(/<link rel="manifest"[^>]*>/,'').replace(/<link rel="apple-touch-icon"[^>]*>/,'').replace('/assets/app-icon.svg','data:image/svg+xml;base64,'+ico.toString('base64')).replace('href="/#top"','href="#top"').replace('href="/resume"','href="resume.html"').replace('href="/"','href="index.html"').replace(/\/assets\/brands\/([\w.-]+)/g,(m,f)=>embedded[f]||m).replace(/<script type="module" src="\/assets\/motion.bundle.js"><\/script>/,'');
await writeFile(new URL('index.html',folder),inline(portfolio(d),'light'));
await writeFile(new URL('dark.html',folder),inline(portfolio(d),'dark'));
await writeFile(new URL('resume.html',folder),inline(resume(d)));

import {mkdir,copyFile,readdir} from 'node:fs/promises';
import {build} from 'esbuild';
await build({entryPoints:['src/motion-enhance.js'],bundle:true,minify:true,format:'esm',outfile:'public/assets/motion.bundle.js'});
await mkdir('public/assets/unicons',{recursive:true});
const names=['arrow-right','external-link-alt','github','linkedin','envelope','moon','sun','map-marker','download-alt','brackets-curly','database','clipboard-alt','game-structure','list-ul','laptop','wrench','briefcase','university','users-alt','trophy','leaf','book-open','shopping-bag','graduation-cap','bars','times','check','lock','desktop','mobile-android','tablet'];
for(const name of names){try{await copyFile(`node_modules/@iconscout/unicons/svg/line/${name}.svg`,`public/assets/unicons/${name}.svg`)}catch{console.warn('Icon not installed:',name)}}
try{await copyFile('node_modules/@iconscout/unicons/LICENSE','public/assets/unicons/LICENSE')}catch{}
console.log('Motion bundle and available IconScout SVGs installed.');

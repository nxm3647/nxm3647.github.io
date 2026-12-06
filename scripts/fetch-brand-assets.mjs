import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import {spawnSync} from 'node:child_process';
const entries=JSON.parse(await readFile(new URL('../src/brand-assets.json',import.meta.url),'utf8'));
const dest=new URL('../public/assets/brands/',import.meta.url);await mkdir(dest,{recursive:true});
let failed=0;await Promise.all(Object.entries(entries).map(async([name,a])=>{const target=new URL(a.file,dest);if(existsSync(target))return;try{const r=await fetch(a.url,{signal:AbortSignal.timeout(15000),headers:{'User-Agent':'NandishaPortfolioAssetInstaller/2.0'}});if(!r.ok||!r.headers.get('content-type')?.startsWith('image/'))throw Error('Unexpected response '+r.status);const bytes=Buffer.from(await r.arrayBuffer());if(bytes.length>5_000_000)throw Error('Image too large');await writeFile(target,bytes);console.log('Saved '+name)}catch(e){failed++;console.warn('Not saved '+name+': '+e.message)}}));
console.log(`${failed} assets not downloaded. Existing local assets and online references remain available.`);const p=spawnSync(process.execPath,['scripts/export-preview.mjs'],{cwd:new URL('..',import.meta.url),stdio:'inherit'});process.exitCode=failed||p.status?1:0;

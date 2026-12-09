import fs from 'node:fs';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import {chromium} from 'playwright';
const run=(cmd,args,cwd=process.cwd())=>execFileSync(cmd,args,{cwd,stdio:'inherit'});
const str=p=>fs.readFileSync(p,'utf8');
const put=(p,s)=>{fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)};
const json=(p,x)=>put(p,JSON.stringify(x,null,2)+'\n');
const pin='2986371e14d6dbb40d0bbb634568e9be723b2828',cpin='9de36da036699f910cee51e8af37667535c081cd';
const cwd=process.cwd(),catalog=JSON.parse(str('registry/websites.json'));
const entries=[
 {id:'ATZ-WEB-008',title:'Brightside Dental — Clinic',name:'Clinic / Brightside Dental',folder:'clinic',repo:'empeeryal/freeframe-templates',pin,version:'1.1.14',source:'/tmp/freeframe-dental/clinic',url:'https://freeframe.dev/templates/clinic',docs:'https://freeframe.dev/templates/clinic/docs',desc:'Website dental multipágina, agenda guiada, equipo, tratamientos, información de pacientes y contacto. Práctica ficticia de Freeframe; ilustraciones originales MIT.'},
 {id:'ATZ-WEB-009',title:'Grin Lane Dental — Smile',name:'Smile / Grin Lane Dental',folder:'smile',repo:'empeeryal/freeframe-templates',pin,version:'1.0.11',source:'/tmp/freeframe-dental/smile',url:'https://freeframe.dev/templates/smile',docs:'https://freeframe.dev/templates/smile/docs',desc:'Website dental familiar y cosmético, reserva guiada, estimador de costes, equipo, pacientes y guía de urgencias de demostración. Ilustraciones originales MIT.'},
 {id:'ATZ-WEB-010',title:'CareWell Clinic',name:'CareWell Clinic / CodesPanda',repo:'codespanda/carewell-clinic',pin:cpin,version:'1.0.0',source:'/tmp/carewell-source',url:'https://carewellclinic.codespanda.com/',docs:'https://codespanda.com/templates/carewell-clinic/docs',desc:'Website de clínica multidisciplinaria en React/Vite: especialidades, médicos, citas, paquetes, galería, blog y consulta de informes de ejemplo. Medios externos no archivados; licencia MIT declarada por el proveedor.'}
];
const guard=`<meta name="robots" content="noindex,nofollow"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: https://images.unsplash.com https://randomuser.me; connect-src 'none'; form-action 'none'; object-src 'none'; frame-src 'none'; base-uri 'self'">`;
const banner='<div role="note" style="position:relative;z-index:10;background:#193b43;color:white;text-align:center;padding:8px 12px;font:13px/1.5 system-ui">ATREZZO · PLANTILLA DEMO — datos ficticios. No introduzcas datos personales o médicos. No se realizan citas ni envíos reales.</div>';
const safeJS="document.addEventListener('click',function(e){var a=e.target.closest('a[href]');if(a&&/^(tel:|mailto:|https?:)/i.test(a.getAttribute('href'))){e.preventDefault()}},true);document.addEventListener('submit',function(e){e.preventDefault()},true);";
const note=(e)=>'# '+e.id+' — '+e.title+'\n\nFuente oficial: https://github.com/'+e.repo+'/tree/'+e.pin+'\n\nDocumentación: '+e.docs+'\n\nVersión de fuente fijada por commit. ZIP contiene los archivos originales en source/ y la información de procedencia. No se modifica la fuente externa. La preview de ATREZZO es una derivada de seguridad (noindex, barrera de envíos externos, aviso de demo). No es una clínica real. No se deben introducir datos personales o médicos, ni reutilizar nombres, precios, testimonios, diagnósticos, formularios o recomendaciones médicas de ejemplo como información real. Antes de publicar, configurar y comprobar datos, medios, permisos, accesibilidad, privacidad, destinatario y recepción efectiva. client_ready:false.\n\n'+(e.folder?'HTML y CSS compilado, JavaScript original. Abrir source/index.html o servir la carpeta. Mantener LICENSE.txt y DOCS.md. Fuentes Google Fonts externas, no empaquetadas; licencia de ilustraciones originales documentada por Freeframe.':'React/Vite. Node 20+, cd source, npm ci, npm run dev. El ZIP no ejecuta el workflow de despliegue del proveedor; CNAME y workflow originales se conservan como evidencia inerte en upstream-deployment/. No usar esos archivos para publicar. La documentación oficial declara MIT para el template; el repositorio fijado no trae LICENSE independiente, se adjunta aviso de procedencia y texto MIT estándar. Los medios suministrados por el autor se conservan como demo; las fotos externas Unsplash y RandomUser solo se referencian y no se redistribuyen. Verificar derechos individuales, consentimientos y procedencia antes del uso comercial. La preview utiliza HashRouter para navegar bajo la biblioteca estática. Informes y citas son simulaciones locales, sin datos reales.')+'\n';
const mitText='MIT License\n\nCopyright (c) 2026 CodesPanda\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.\n';
const hash=p=>crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(x=>x.isDirectory()?walk(path.join(d,x.name)):[path.join(d,x.name)]);
for(const e of entries){
 const root='websites/templates/'+e.id+'/v1',abs=path.resolve(root),stage='/tmp/'+e.id+'-package',source=stage+'/source';
 fs.mkdirSync(abs,{recursive:true});fs.mkdirSync(stage,{recursive:true});
 const gitRoot=e.folder?'/tmp/freeframe-dental':'/tmp/carewell-source';
 assert.equal(execFileSync('git',['-C',gitRoot,'rev-parse','HEAD'],{encoding:'utf8'}).trim(),e.pin);
 fs.mkdirSync(source,{recursive:true});
 // Copy tracked bytes only. No .git, no caches, no generated dependencies.
 const files=execFileSync('git',['-C',gitRoot,'ls-files','-z',...(e.folder?[e.folder+'/']:[])],{encoding:'utf8'}).split('\0').filter(Boolean);
 const raw=[];
 for(const file of files){
   const relative=e.folder?file.slice(e.folder.length+1):file;
   const dest=!e.folder&&(relative.startsWith('.github/')||relative==='public/CNAME')?stage+'/upstream-deployment/'+relative:source+'/'+relative;
   fs.mkdirSync(path.dirname(dest),{recursive:true});fs.copyFileSync(gitRoot+'/'+file,dest);
   raw.push({path:path.relative(stage,dest),sha256:hash(dest),source_path:file});
 }
 if(e.folder){assert.match(str(source+'/LICENSE.txt'),/Permission is hereby granted/);}
 else {
   put(stage+'/LICENSE-NOTICE.md','The author explicitly declares MIT in '+e.docs+' (checked 2026-12-09), and https://codespanda.com/templates/carewell-clinic. Upstream commit has no standalone license file. LICENSE.txt reproduces the standard MIT text with the copyright holder/year from the author website, not a byte-identical upstream file. External media and dependency licenses remain separate.\n');
   put(source+'/LICENSE.txt',mitText);
 }
 put(stage+'/README-ATREZZO.md',note(e));put(abs+'/README.md',note(e));
 json(stage+'/SOURCE-MANIFEST.json',{repository:e.repo,commit:e.pin,license:'MIT',license_origin:e.folder?'upstream LICENSE.txt':e.docs,files:raw,publication_approved:false});
 // Keep exact, usable source files in the ZIP and use a guarded preview separately.
 run('zip',['-q','-r',abs+'/'+e.id+'-v1.zip','.'],stage);
 let pages;
 if(e.folder){
   fs.cpSync(source,abs+'/site',{recursive:true});pages=fs.readdirSync(source).filter(x=>x.endsWith('.html')).sort();
   for(const name of pages){
     const f=abs+'/site/'+name;let doc=str(f);assert.match(doc,/<\/head>/i);doc=doc.replace(/<\/head>/i,guard+'<script src="atrezzo-review.js" defer></script></head>').replace(/<body\b[^>]*>/i,m=>m+banner);put(f,doc);
   }
   put(abs+'/site/atrezzo-review.js',safeJS);
 }else{
   const work='/tmp/carewell-preview';
   fs.cpSync(source,work,{recursive:true});
   const main=work+'/src/main.jsx';let js=str(main).replaceAll('BrowserRouter','HashRouter').replace(' basename={import.meta.env.BASE_URL}','');put(main,js);
   const html=work+'/index.html';let doc=str(html).replace(/<\/head>/i,guard+'<script type="module" src="/review.js"></script></head>').replace(/<body\b[^>]*>/i,m=>m+banner);put(html,doc);
   put(work+'/review.js',safeJS);
   // Restrict npm install scripts and remove upstream deployment configuration.
   run('npm',['ci','--ignore-scripts','--no-audit','--no-fund'],work);
   run('npm',['run','build','--','--base','./'],work);
   fs.cpSync(work+'/dist',abs+'/site',{recursive:true});
   const site=str(work+'/src/data/site.js');const slugs=[...site.matchAll(/slug:\s*"([^"]+)"/g)].map(m=>m[1]);assert.equal(slugs.length,14);
   pages=['index.html',...['about','services','doctors','reports','packages','faq','gallery','careers','blog','contact','appointment','privacy-policy','terms'].map(p=>'index.html#/'+p),...slugs.map((s,i)=>'index.html#/'+(i<8?'services/':'blog/')+s),'index.html#/not-found'];
 }
 assert.ok(pages.includes('index.html'));
 json(abs+'/source-manifest.json',{repository:e.repo,commit:e.pin,license:'MIT',license_source:e.folder?'upstream LICENSE.txt':e.docs,source_files:raw.length,package_sha256:hash(abs+'/'+e.id+'-v1.zip'),source_file_hashes:raw,client_ready:false});
 catalog.entries.push({id:e.id,version:'1.0.0',upstream_version:e.folder?e.version:null,title:e.title,source_name:e.name,source_repo:e.repo,source_commit:e.pin,sector:'Dental / Salud',tags:['dental','healthcare','clinic','multipágina','MIT'],description:e.desc,pages,preview:root+'/site/index.html',original_preview:e.url,poster:root+'/poster.webp',package:root+'/'+e.id+'-v1.zip',guide:root+'/README.md',status:'validated_template',client_ready:false});
}
json('registry/websites.json',catalog);
const browser=await chromium.launch({headless:true});
try{
 for(const e of entries){
   const entry=catalog.entries.find(x=>x.id===e.id);const root=path.dirname(entry.guide);const failures=[];const rows=[];
   for(const width of [375,768,1024,1440]){
     const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
     // Block arbitrary third-party requests; approved external font/photo domains
     // may be unavailable in the runner. Track separately from route rendering.
     const remote=new Set();await context.route('**/*',r=>{const u=new URL(r.request().url());if(u.origin==='http://127.0.0.1:8765')return r.continue();remote.add(u.hostname);return r.abort()});
     const page=await context.newPage();let errors=[];page.on('pageerror',err=>errors.push(String(err)));
     for(const route of entry.pages){
       errors=[];const url='http://127.0.0.1:8765/'+root+'/site/'+route;
       // HashRouter route changes do not return a new HTTP response. Load each route independently.
       await page.goto('about:blank');
       const res=await page.goto(url,{waitUntil:'domcontentloaded'});await page.locator('h1').first().waitFor({state:'attached',timeout:12000});
       await page.waitForTimeout(100);
       const result=await page.evaluate(()=>({h1:document.querySelector('h1')?.textContent?.trim(),visible:document.body.innerText.trim().length,overflow:document.documentElement.scrollWidth>innerWidth+2,robots:document.querySelector('meta[name=robots]')?.content,csp:document.querySelector('meta[http-equiv="Content-Security-Policy"]')?.content}));
       const ok=!!res?.ok()&&!!result.h1&&result.visible>80&&result.robots?.includes('noindex')&&result.csp?.includes("form-action 'none'")&&!errors.length&&!result.overflow;
       const row={route,width,ok,heading:result.h1,overflow:result.overflow,errors};rows.push(row);if(!ok)failures.push(row);
       if(width===1440&&route==='index.html'){await page.screenshot({path:'/tmp/'+e.id+'.png',animations:'disabled'});run('python3',['-c','from PIL import Image; import sys; Image.open(sys.argv[1]).convert("RGB").resize((960,600)).save(sys.argv[2],"WEBP",quality=88)','/tmp/'+e.id+'.png',root+'/poster.webp']);}
     }
     await context.close();
     console.log('TEMPLATE_VIEWPORT',e.id,width,entry.pages.length,'external_hosts_blocked',Array.from(remote));
   }
   json(root+'/qa.json',{status:failures.length?'failed':'passed',routes:entry.pages.length,checks:rows,failures,external_media:'Remote fonts and photos deliberately blocked in route QA; visual parity of remote media not asserted',client_ready:false});
   console.log('TEMPLATE_QA',JSON.stringify({id:e.id,pages:entry.pages.length,cases:rows.length,passed:rows.length-failures.length,failures:failures.slice(0,8)}));
   assert.equal(failures.length,0,e.id+' route/viewport failures');
 }
}finally{await browser.close()}

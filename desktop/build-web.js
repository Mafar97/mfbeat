const fs=require('fs'),path=require('path');const {minify:htmlMin}=require('html-minifier-terser');
// Uso: node desktop/build-web.js <pasta-de-saida>
const SRC=path.join(__dirname,'..'),OUT=path.resolve(process.argv[2]||path.join(SRC,'..','mfbeat-app'));
let s=fs.readFileSync(SRC+'/index.html','utf8');
const rep=(a,b)=>{if(!s.includes(a))throw new Error('missing: '+a.slice(0,60));s=s.split(a).join(b)};
rep("const ART_URL='https://claude.ai/artifact/9nhkw62dPe5Jth9dNLsiDo';","const ART_URL='';");
rep('<link rel="artifact-thumbnail" href="thumb.png">','<meta name="description" content="MFBeat: crie bases e músicas no celular, sem precisar saber música."><meta property="og:title" content="MFBeat"><meta property="og:description" content="Crie bases e músicas no celular."><meta property="og:image" content="logo/mfbeat-capa.png"><meta name="theme-color" content="#ff4d2e">');
s=s.replace(/<meta name="claude:search"[^>]*>/,'');
rep('<claude-share></claude-share>','');
rep("try{if(window.claude&&window.claude.use){dlP=window.claude.use('downloads');dbP=window.claude.use('db')}}catch(e){}",
 "dlP=Promise.resolve({save:async({filename,data})=>{const u=URL.createObjectURL(data),a=document.createElement('a');a.href=u;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000)}});");
rep('<button class="btn" data-a="mkLink">Gerar link</button>','');
rep('Gere um link ou um código com a música inteira','Gere um código com a música inteira');
rep('<b>O microfone direto não é liberado dentro do Claude.</b>','<b>Este navegador não liberou o microfone.</b>');
fs.rmSync(OUT+'/s',{recursive:true,force:true});fs.mkdirSync(OUT+'/s',{recursive:true});fs.mkdirSync(OUT+'/logo',{recursive:true});
for(const f of fs.readdirSync(SRC+'/s'))fs.copyFileSync(SRC+'/s/'+f,OUT+'/s/'+f);
fs.copyFileSync(SRC+'/logo/mfbeat-logo.svg',OUT+'/logo/mfbeat-logo.svg');fs.copyFileSync(SRC+'/logo/mfbeat-capa.png',OUT+'/logo/mfbeat-capa.png');
htmlMin(s,{collapseWhitespace:true,conservativeCollapse:true,removeComments:true,minifyCSS:true,minifyJS:{compress:{passes:2},mangle:{toplevel:true}}}).then(m=>{fs.writeFileSync(OUT+'/index.html',m);fs.writeFileSync(OUT+'/.nojekyll','');console.log('in',s.length,'out',m.length)});

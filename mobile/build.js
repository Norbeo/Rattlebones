// Copie le jeu dans www/ pour Capacitor
const fs=require('fs'),p=require('path'),src=p.join(__dirname,'..'),dst=p.join(__dirname,'www');
fs.mkdirSync(dst,{recursive:true});
for(const f of['index.html','fonts.css','manifest.webmanifest','sw.js','assets','icons'])fs.cpSync(p.join(src,f),p.join(dst,f),{recursive:true});
console.log('www/ à jour');

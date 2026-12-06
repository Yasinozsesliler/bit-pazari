// İspanyolca/Portekizce sözlüğü İngilizceyle birleştirir: çevrilmemiş metin İngilizce kalır. node merge.js es
const fs = require('fs'), path = require('path'); const L = process.argv[2];
const en = JSON.parse(fs.readFileSync(path.join(__dirname, 'en.json'), 'utf8'));
const tr = JSON.parse(fs.readFileSync(path.join(__dirname, L + '.json'), 'utf8'));
const out = Object.assign({}, en, tr);
const W = process.argv[3] || 'www';
fs.writeFileSync(path.join(W, '_' + L + '.json'), JSON.stringify(out));
console.log('merge', L, Object.keys(tr).length, '/', Object.keys(en).length);

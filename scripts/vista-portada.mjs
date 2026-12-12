// Escribe la portada como página fija para revisarla con las herramientas de diseño:
// node scripts/vista-portada.mjs [carpeta]  (por defecto .taste-skill/portada)
import { mkdirSync, writeFileSync, cpSync } from 'node:fs';
import { join } from 'node:path';
import { paginaSticker } from '../sticker.js';

const dir = process.argv[2] || '.taste-skill/portada';
mkdirSync(dir, { recursive: true });
cpSync('public', dir, { recursive: true });
writeFileSync(join(dir, 'index.html'), paginaSticker({ indexar: true }));
console.log('vista:', join(dir, 'index.html'));

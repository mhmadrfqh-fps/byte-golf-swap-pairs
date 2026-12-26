import { readdirSync, readFileSync, writeFileSync } from 'fs';
const input = process.env.MAKEFUN_INPUT_DIR || '/input';
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const name = readdirSync(input)[0];
const text = readFileSync(input + '/' + name, 'utf8');
writeFileSync(output + '/' + name.slice(0, -3) + '.out', text.replace(/([^\n])([^\n])/ug, '$2$1'));

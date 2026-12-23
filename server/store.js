// Saves enquiries and contest entries, one per line, in the data folder.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const DATA = path.resolve(process.env.DATA_DIR || 'data');
const file = (kind) => path.join(DATA, kind + '.jsonl');

export function save(kind, fields) {
  fs.mkdirSync(DATA, { recursive: true });
  const record = { ref: crypto.randomBytes(4).toString('hex').toUpperCase(), at: new Date().toISOString(), ...fields };
  fs.appendFileSync(file(kind), JSON.stringify(record) + '\n', { mode: 0o600 });
  return record;
}
export function list(kind) {
  try { return fs.readFileSync(file(kind), 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)); }
  catch (e) { if (e.code === 'ENOENT') return []; throw e; }
}
export const print = (r) => Object.entries(r).filter(([, v]) => v !== '').map(([k, v]) => `${k}: ${v}`).join('\n');

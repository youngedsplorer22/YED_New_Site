// Shows everything people have sent: npm run inbox
try { process.loadEnvFile(); } catch { /* no .env file */ }
const { list, print } = await import('../server/store.js');
for (const kind of ['enquiries', 'contest']) {
  const rows = list(kind);
  console.log(`\n${kind.toUpperCase()} (${rows.length})\n`);
  for (const r of rows) console.log(print(r) + '\n');
}

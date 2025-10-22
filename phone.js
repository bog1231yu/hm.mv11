const fs = require('fs');
const path = require('path');

const contactsFile = path.join(__dirname, 'contacts.json');

function load() {
  if (!fs.existsSync(contactsFile)) return [];
  try { return JSON.parse(fs.readFileSync(contactsFile, 'utf8')); } catch { return []; }
}

function save(list) { fs.writeFileSync(contactsFile, JSON.stringify(list, null, 2), 'utf8'); }

function isValidNumber(n) {
  return typeof n === 'string' && /^\d{5,15}$/.test(n);
}

const args = process.argv.slice(2);
const cmd = args[0];

if (cmd === 'add') {
  const number = args[1];
  const name = args[2] || '';
  if (!number) return console.error('Usage: node phone.js add <number> [name]');
  if (!isValidNumber(number)) return console.error('Invalid phone number. Use digits only, length 5-15');
  const list = load();
  const exists = list.find(c => c.number === number);
  if (exists) {
    console.log('Number already exists, not adding duplicate:', number);
  } else {
    list.push({ number, name });
    save(list);
    console.log('Added', number);
  }
} else if (cmd === 'delete') {
  const number = args[1];
  if (!number) return console.error('Usage: node phone.js delete <number>');
  const list = load();
  const filtered = list.filter(c => c.number !== number);
  if (filtered.length === list.length) return console.error('Number not found:', number);
  save(filtered);
  console.log('Deleted', number);
} else if (cmd === 'show') {
  const list = load();
  console.log(JSON.stringify(list, null, 2));
} else {
  console.log('Usage: node phone.js <add|delete|show> ...');
}

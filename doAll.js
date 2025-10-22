const fs = require('fs');
const path = require('path');
const fetch = require('node-fetch');

const usersPath = path.join(__dirname, 'users.json');

async function fetchUsers() {
  const res = await fetch('https://jsonplaceholder.typicode.com/users');
  const data = await res.json();
  const filtered = data.map(u => ({ id: u.id, name: u.name, username: u.username, email: u.email }));
  fs.writeFileSync(usersPath, JSON.stringify(filtered, null, 2), 'utf8');
  console.log('users.json written with', filtered.length, 'users');
}

async function main() {
  const arg = process.argv[2];
  if (!arg || arg === 'users') {
    await fetchUsers();
  }
  if (!arg || arg === 'analyze') {
    require('./analyze');
  }
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});

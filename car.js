const fs = require('fs');
const path = require('path');

const carsFile = path.join(__dirname, 'cars.json');

function load() {
  if (!fs.existsSync(carsFile)) return [];
  try { return JSON.parse(fs.readFileSync(carsFile, 'utf8')); } catch { return []; }
}

function save(list) { fs.writeFileSync(carsFile, JSON.stringify(list, null, 2), 'utf8'); }

const args = process.argv.slice(2);
if (args.length === 0) return console.log('Usage: node car.js <add|show> ...');

if (args[0] === 'show') {
  const filter = args[1];
  if (!filter) {
    console.log('Provide a filter (year or color)');
    process.exit(0);
  }
  const list = load();
  const res = list.filter(c => `${c.carReleaseDate}` === filter || c.carColor === filter);
  console.log(JSON.stringify(res, null, 2));
} else {
  const carName = args[0];
  const carReleaseDate = args[1];
  const carColor = args[2];
  if (!carName || !carReleaseDate || !carColor) return console.error('Usage: node car.js <carName> <releaseDate> <color>');
  const list = load();
  list.push({ carName, carColor, carReleaseDate });
  save(list);
  console.log('Car added');
}

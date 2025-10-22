const fs = require('fs');
const path = require('path');

const txtFile = path.join(__dirname, 'random.txt');
const resultFile = path.join(__dirname, 'result.json');

function analyze() {
  if (!fs.existsSync(txtFile)) {
    fs.writeFileSync(txtFile, 'This is a sample sentence for random.txt to be analyzed.', 'utf8');
  }
  const text = fs.readFileSync(txtFile, 'utf8');
  const words = (text.trim().length === 0) ? 0 : text.trim().split(/\s+/).length;
  const vowels = (text.match(/[aeiouAEIOU]/g) || []).length;
  const chars = (text.replace(/\s/g, '')).length;
  const res = { word: words, vowel: vowels, chars };
  fs.writeFileSync(resultFile, JSON.stringify(res, null, 2), 'utf8');
  console.log('Analyzed', txtFile);
}

if (require.main === module) analyze();

module.exports = analyze;

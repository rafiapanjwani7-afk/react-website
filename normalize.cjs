const fs = require('fs');

const file = 'src/data/products.js';
let content = fs.readFileSync(file, 'utf8');

// replace name: with title:
content = content.replace(/name:/g, 'title:');
// replace rating: 4.8 with rating: { rate: 4.8, count: 120 }
content = content.replace(/rating:\s*([\d.]+)/g, 'rating: { rate: $1, count: 120 }');

fs.writeFileSync(file, content);
console.log('Normalized products.js');

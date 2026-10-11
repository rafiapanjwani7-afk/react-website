const fs = require('fs');
const path = require('path');

const dirs = [
  'src/app',
  'src/components',
  'src/context',
  'src/features/cart',
  'src/features/wishlist',
  'src/features/products',
  'src/pages',
  'src/data',
  'src/animations',
];

dirs.forEach(dir => {
  fs.mkdirSync(path.join(__dirname, dir), { recursive: true });
});

console.log('Directories created successfully.');

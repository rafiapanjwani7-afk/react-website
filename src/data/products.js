// Local Asset Imports
import menShirt from '../assets/t-shirt.png';
import menPaint2 from '../assets/menpaint.png';
import mendress from '../assets/menjacket2.png';
import goldenShirt from '../assets/golden-shirt.png';
import menPaint from '../assets/menpaint2.png';
import menShirt2 from '../assets/shirt.png';
import fancyshirt from '../assets/shirt2.png';
import BlazerJacket from '../assets/Blazer-Jacket.jpg'

import womenDress from '../assets/partywear.png';
import womenImg from '../assets/women-img.png';
import wommencord from '../assets/cordset.png';
import shirt from '../assets/womentop.png';
import whiteShirt from '../assets/whiteshirt.png';
import partywear from '../assets/women-dress.png';
import womendress from '../assets/womendress.png';
import paintshirt from '../assets/womenpaintShirt.png';

import leatherBag from '../assets/leatherbag.png';
import bag from '../assets/leatherbag2.png';
import sunglasses from '../assets/sunglasses.png';
import earing from '../assets/earing2.png';
import necklace from '../assets/necklace.png';
// import watch from '../assets/watch.png';
import watch from '../assets/watch2.jpg';
import ring from '../assets/ring.png';
import LeatherBelt from '../assets/Leather-Belt.jpg'

export const products = [
  // Men
  {
    id: 'm1',
    title: 'Classic Oxford Shirt',
    price: 4500,
    category: 'Men',
    description: 'A timeless Oxford shirt tailored for a perfect fit. Ideal for both casual and formal occasions.',
    image: menShirt,
    rating: { rate: 4.8, count: 120 },
    isNew: true,
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'm2',
    title: 'Tailored Chino Pants',
    price: 3200,
    category: 'Men',
    description: 'Comfortable and stylish chino pants, made from premium cotton blend.',
    image: menPaint2,
    rating: { rate: 4.5, count: 120 },
    sizes: ['30', '32', '34', '36'],
  },
  {
    id: 'm3',
    title: 'Vintage Leather Jacket',
    price: 18500,
    category: 'Men',
    description: 'Genuine leather jacket with a vintage finish, perfect for adding an edge to any outfit.',
    image: mendress,
    rating: { rate: 5.0, count: 120 },
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'm4',
    title: 'Golden Luxury Shirt',
    price: 5400,
    category: 'Men',
    description: 'Luxurious golden accent shirt designed for high-end evening events.',
    image: goldenShirt,
    rating: { rate: 4.7, count: 120 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'm5',
    title: 'Slim Fit Denim Pants',
    price: 4800,
    category: 'Men',
    description: 'Premium slim-fit jeans designed for all-day comfort and style.',
    image: menPaint,
    rating: { rate: 4.6, count: 120 },
    sizes: ['30', '32', '34'],
  },
  {
    id: 'm6',
    title: 'Linen Summer Shirt',
    price: 3600,
    category: 'Men',
    description: 'Lightweight linen shirt to keep you cool during summer days.',
    image: menShirt2,
    rating: { rate: 4.3, count: 120 },
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'm7',
    title: 'Premium Printed Casual Shirt',
    price: 3600,
    category: 'Men',
    description: 'A stylish casual shirt featuring an eye-catching design, perfect for everyday wear and modern outfits.',
    image: fancyshirt,
    rating: { rate: 4.3, count: 120 },
    sizes: ['S', 'M', 'L', 'XL'],
  },{
    id: 'm8',
    title: 'Tailored Blazer Jacket',
    price: 14200,
    category: 'Men',
    description: 'Sharp tailored blazer designed for formal evenings and sophisticated styling.',
    image: BlazerJacket, // ya koi bhi local men asset
    rating: { rate: 4.9, count: 110 },
    sizes: ['M', 'L', 'XL'],
  },

  // Women
  {
    id: 'w1',
    title: 'Silk Slip Dress',
    price: 8500,
    category: 'Women',
    description: 'Elegant silk slip dress featuring a fluid silhouette and delicate straps.',
    image: womenDress,
    rating: { rate: 4.9, count: 120 },
    isNew: true,
    sizes: ['XS', 'S', 'M', 'L'],
  },
  {
    id: 'w2',
    title: 'Designer Tailored Attire',
    price: 9200,
    category: 'Women',
    description: 'Premium tailored women attire for sleek luxury styling.',
    image: womenImg,
    rating: { rate: 4.8, count: 110 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'w3',
    title: 'Modern Co-ord Set',
    price: 7800,
    category: 'Women',
    description: 'Chic two-piece co-ord set designed for effortless elegance and comfort.',
    image: wommencord,
    rating: { rate: 4.8, count: 110 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'w4',
    title: 'Casual Chic Top',
    price: 4100,
    category: 'Women',
    description: 'Versatile casual blouse crafted with high-grade breathable fabric.',
    image: shirt,
    rating: { rate: 4.6, count: 95 },
    sizes: ['XS', 'S', 'M'],
  },
  {
    id: 'w5',
    title: 'Tailored Trouser & Blouse Set',
    price: 6800,
    category: 'Women',
    description: 'Sophisticated matching blouse and pants combination for contemporary styling.',
    image: paintshirt,
    rating: { rate: 4.7, count: 130 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'w6',
    title: 'Classic White Linen Blouse',
    price: 5200,
    category: 'Women',
    description: 'Crisp white blouse designed with subtle tailored details.',
    image: whiteShirt,
    rating: { rate: 4.7, count: 130 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'w7',
    title: 'Elegant Evening Gown',
    price: 11500,
    category: 'Women',
    description: 'Stunning luxury gown with intricate design for high-end celebrations.',
    image: womendress,
    rating: { rate: 4.9, count: 140 },
    sizes: ['S', 'M', 'L'],
  },
  {
    id: 'w8',
    title: 'Glamorous Party Wear Dress',
    price: 10200,
    category: 'Women',
    description: 'Exquisite party wear outfit styled with premium fabrics and modern cuts.',
    image: partywear,
    rating: { rate: 4.8, count: 125 },
    sizes: ['S', 'M', 'L'],
  },

  // Accessories
  {
    id: 'a1',
    title: 'Minimalist Leather Tote',
    price: 12000,
    category: 'Accessories',
    description: 'Spacious and durable leather tote bag for everyday essentials.',
    image: leatherBag,
    rating: { rate: 4.9, count: 120 },
    sizes: ['One Size'],
  },
  {
    id: 'a2',
    title: 'Structured Shoulder Bag',
    price: 14500,
    category: 'Accessories',
    description: 'Elegant luxury shoulder bag with fine stitching and compact style.',
    image: bag,
    rating: { rate: 4.8, count: 105 },
    sizes: ['One Size'],
  },
  {
    id: 'a3',
    title: 'Classic Sunglasses',
    price: 4500,
    category: 'Accessories',
    description: 'Timeless sunglasses with UV protection and modern frame geometry.',
    image: sunglasses,
    rating: { rate: 4.7, count: 120 },
    sizes: ['One Size'],
  },
  {
    id: 'a4',
    title: 'Chunky Gold Earrings',
    price: 2800,
    category: 'Accessories',
    description: 'Bold and lightweight gold earrings to complete your statement look.',
    image: earing,
    rating: { rate: 4.6, count: 120 },
    isNew: true,
    sizes: ['One Size'],
  },
  {
    id: 'a5',
    title: 'Elegant Gold Necklace',
    price: 6500,
    category: 'Accessories',
    description: 'Delicate gold chain necklace featuring fine craftsmanship.',
    image: necklace,
    rating: { rate: 4.9, count: 85 },
    sizes: ['One Size'],
  },
  {
    id: 'a6',
    title: 'Classic Chronograph Watch',
    price: 18500,
    category: 'Accessories',
    description: 'Elegant chronograph watch with a leather strap and luxury detailing.',
    image: watch,
    rating: { rate: 5.0, count: 140 },
    sizes: ['One Size'],
  },
  {
    id: 'a7',
    title: 'Luxury Gold Ring',
    price: 7500,
    category: 'Accessories',
    description: 'Sophisticated band with sparkling gem detail and polished finish.',
    image: ring,
    rating: { rate: 4.9, count: 90 },
    sizes: ['One Size'],
  },
  {
    id: 'a8',
    title: 'Designer Leather Belt',
    price: 3500,
    category: 'Accessories',
    description: 'Classic handcrafted leather belt with a polished metallic buckle.',
    image: LeatherBelt, // ya koi bhi local accessory asset
    rating: { rate: 4.7, count: 95 },
    sizes: ['One Size'],
  },
];
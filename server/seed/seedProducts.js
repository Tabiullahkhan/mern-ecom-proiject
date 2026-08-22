require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Product = require('../models/Product');

const products = [
  {
    name: 'Wireless Earbuds Pro',
    description: 'True wireless earbuds with active noise cancellation and 30-hour battery life.',
    price: 59.99,
    category: 'Electronics',
    brand: 'SoundMax',
    stock: 40,
    images: [{ url: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500' }],
  },
  {
    name: 'Mechanical Keyboard RGB',
    description: 'Hot-swappable mechanical keyboard with per-key RGB lighting and tactile switches.',
    price: 89.99,
    category: 'Electronics',
    brand: 'KeyForge',
    stock: 25,
    images: [{ url: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500' }],
  },
  {
    name: '4K Action Camera',
    description: 'Waterproof action camera with 4K60fps recording and image stabilization.',
    price: 149.99,
    category: 'Electronics',
    brand: 'GoShot',
    stock: 15,
    images: [{ url: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=500' }],
  },
  {
    name: 'Classic Leather Sneakers',
    description: 'Handcrafted leather sneakers with a cushioned insole for all-day comfort.',
    price: 79.99,
    category: 'Footwear',
    brand: 'Stridewell',
    stock: 50,
    images: [{ url: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500' }],
  },
  {
    name: 'Trail Running Shoes',
    description: 'Grip-focused trail shoes built for off-road terrain and long distances.',
    price: 94.99,
    category: 'Footwear',
    brand: 'StrideFit',
    stock: 35,
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500' }],
  },
  {
    name: 'Minimalist Analog Watch',
    description: 'Slim stainless steel watch with a sapphire crystal face and leather strap.',
    price: 129.99,
    category: 'Accessories',
    brand: 'Chronoline',
    stock: 20,
    images: [{ url: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500' }],
  },
  {
    name: 'Canvas Weekender Bag',
    description: 'Durable canvas travel bag with leather trim, fits a weekend getaway.',
    price: 64.99,
    category: 'Accessories',
    brand: 'TrekPack',
    stock: 30,
    images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500' }],
  },
  {
    name: 'Ceramic Pour-Over Coffee Set',
    description: 'Hand-glazed ceramic dripper and carafe set for slow, precise brewing.',
    price: 44.99,
    category: 'Home & Kitchen',
    brand: 'BrewCraft',
    stock: 28,
    images: [{ url: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=500' }],
  },
  {
    name: 'Cast Iron Skillet 12-inch',
    description: 'Pre-seasoned cast iron skillet, oven-safe and built to last generations.',
    price: 34.99,
    category: 'Home & Kitchen',
    brand: 'HearthCo',
    stock: 45,
    images: [{ url: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=500' }],
  },
  {
    name: 'Aromatherapy Diffuser',
    description: 'Ultrasonic essential oil diffuser with 7-color ambient LED lighting.',
    price: 27.99,
    category: 'Home & Kitchen',
    brand: 'Puravida',
    stock: 38,
    images: [{ url: 'https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=500' }],
  },
  {
    name: 'Ergonomic Office Chair',
    description: 'Breathable mesh-back office chair with adjustable lumbar support.',
    price: 189.99,
    category: 'Home & Kitchen',
    brand: 'SitRight',
    stock: 12,
    images: [{ url: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500' }],
  },
  {
    name: 'Polarized Sport Sunglasses',
    description: 'Lightweight polarized sunglasses with UV400 protection and flexible frame.',
    price: 39.99,
    category: 'Accessories',
    brand: 'Solaris',
    stock: 60,
    images: [{ url: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500' }],
  },
];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB connected for seeding...');

    const admin = await User.findOne({ role: 'admin' });

    if (!admin) {
      console.error('No admin user found. Create an admin account first, then re-run this script.');
      process.exit(1);
    }

    const productsWithSeller = products.map((p) => ({ ...p, seller: admin._id }));

    await Product.insertMany(productsWithSeller);

    console.log(`Successfully seeded ${productsWithSeller.length} products using admin: ${admin.email}`);
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error.message);
    process.exit(1);
  }
};

seedProducts();
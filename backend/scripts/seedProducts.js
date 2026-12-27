require('dotenv').config();

const mongoose = require('mongoose');
const Product = require('../models/product');

const products = [
  {
    title: 'Matar Paneer',
    price: 120,
    image: '/Matar-Paneer-Sabzi-Marathi-Recipe-feature.jpg',
    category: 'Food',
    description: 'Delicious Matar Paneer',
    isAvailable: true
  },
  {
    title: 'Dosa',
    price: 90,
    image: '/00078c3a5782b1367a6cdfcc03f710a9.jpg',
    category: 'Food',
    description: 'Fresh and crispy Dosa',
    isAvailable: true
  },
  {
    title: 'Vada Paav',
    price: 60,
    image: '/desktop-wallpaper-vada-pav.jpg',
    category: 'Food',
    description: 'Tasty Mumbai Vada Paav',
    isAvailable: true
  },
  {
    title: 'Veg Biryani',
    price: 180,
    image: '/easy-vegetable-biryani.jpg',
    category: 'Food',
    description: 'Delicious Vegetable Biryani',
    isAvailable: true
  },
  {
    title: 'Pav Bhaji',
    price: 150,
    image: '/OIP.jpeg',
    category: 'Food',
    description: 'Fresh and spicy Pav Bhaji',
    isAvailable: true
  },
  {
    title: 'Samosa',
    price: 30,
    image: '/2069599.webp',
    category: 'Food',
    description: 'Crispy and tasty Samosa',
    isAvailable: true
  }
];

const seedProducts = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env file');
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected');

    let added = 0;
    let skipped = 0;

    for (const product of products) {
      const existingProduct = await Product.findOne({
        title: product.title
      });

      if (existingProduct) {
        skipped++;
        continue;
      }

      await Product.create(product);
      added++;
    }

    console.log(`Products added: ${added}`);
    console.log(`Existing products skipped: ${skipped}`);
    console.log('Product seeding completed successfully');

  } catch (error) {
    console.error('Product Seeding Error:', error.message);
    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
  }
};

seedProducts();
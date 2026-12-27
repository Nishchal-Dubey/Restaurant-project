
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('../models/User');

const createAdmin = async () => {
  try {
    const { MONGO_URI, ADMIN_NAME, ADMIN_EMAIL, ADMIN_PASSWORD } =
      process.env;

    // Validate environment variables
    if (!MONGO_URI) {
      throw new Error('MONGO_URI is missing');
    }

    if (!ADMIN_NAME || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
      throw new Error(
        'ADMIN_NAME, ADMIN_EMAIL and ADMIN_PASSWORD are required'
      );
    }

    if (ADMIN_PASSWORD.length < 8) {
      throw new Error('Admin password must be at least 8 characters');
    }

    await mongoose.connect(MONGO_URI);

    console.log('MongoDB connected');

    const email = ADMIN_EMAIL.trim().toLowerCase();

    // Check whether account already exists
    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log('An account with this email already exists.');
      console.log('No changes were made.');
      return;
    }

    // Hash admin password
    const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

    // Create admin account
    const admin = await User.create({
      name: ADMIN_NAME.trim(),
      email,
      password: hashedPassword,
      role: 'admin'
    });

    console.log('Admin account created successfully!');
    console.log(`Admin email: ${admin.email}`);
    console.log('Role: admin');

  } catch (error) {
    console.error('Admin creation failed:', error.message);
    process.exitCode = 1;

  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
      console.log('MongoDB disconnected');
    }
  }
};

createAdmin();

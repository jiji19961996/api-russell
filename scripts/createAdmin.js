require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');

(async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/russel';

  try {
    await mongoose.connect(uri);

    const email = (process.env.ADMIN_EMAIL || 'admin@russell.local').toLowerCase();
    const existing = await User.findOne({ email });

    if (existing) {
      console.log(`Admin déjà présent: ${email}`);
      return;
    }

    await User.create({
      username: process.env.ADMIN_USERNAME || 'admin',
      email,
      password: process.env.ADMIN_PASSWORD || 'ChangeMe123!'
    });

    console.log(`Admin créé: ${email}`);
  } catch (err) {
    console.error(err);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
})();

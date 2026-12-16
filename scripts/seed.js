// Run once:  npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Admin = require('../models/Admin');
const Project = require('../models/Project');

(async () => {
  await connectDB();

  const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
  if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
  if (ADMIN_PASSWORD.length < 8) throw new Error('ADMIN_PASSWORD must be at least 8 characters');

  if (!(await Admin.findOne({ email: ADMIN_EMAIL.toLowerCase() }))) {
    await Admin.create({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD });
    console.log('Admin created:', ADMIN_EMAIL);
  } else {
    console.log('Admin already exists, skipped');
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany([
      { title: 'CUE SMS', status: 'In progress', order: 1, tools: ['Claude AI', 'VS Code', 'GitHub'],
        description: 'A team-built school ERP for clients. The goal is to make everyday school management simpler and more reliable with an easy-to-use website.' },
      { title: 'CUE ZONE', status: 'In progress', order: 2, tools: ['Claude AI', 'VS Code', 'GitHub'],
        description: 'A service-management platform for businesses such as vehicle and computer service providers, designed to make day-to-day operations easier.' }
    ]);
    console.log('Sample projects added');
  }

  await mongoose.disconnect();
})().catch(err => { console.error(err.message); process.exit(1); });

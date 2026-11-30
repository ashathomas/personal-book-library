
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        const existingAdmin = await User.findOne({
            email: 'admin@library.com'
        });

        if (existingAdmin) {
            console.log('Admin already exists');
            return;
        }

        const hashedPassword = await bcrypt.hash('Admin@123', 10);

        await User.create({
            name: 'Library Admin',
            email: 'admin@library.com',
            password: hashedPassword,
            role: 'admin'
        });

        console.log('Admin created successfully');

    } catch (error) {
        console.log('Error creating admin:', error.message);
    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();

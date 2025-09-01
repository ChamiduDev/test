#!/usr/bin/env node

const mongoose = require('mongoose');
const connectDB = require('./config/db');
const User = require('./models/User');

const fixAdminStatus = async () => {
  await connectDB();

  try {
    console.log('🔍 Checking admin user status...\n');

    // Find admin user
    const admin = await User.findOne({ email: 'admin@admin.com' });
    
    if (!admin) {
      console.log('❌ Admin user not found. Creating one...');
      // Run create-admin script
      require('./utils/createAdmin');
      return;
    }

    console.log('📊 Current admin user details:');
    console.log('   Email:', admin.email);
    console.log('   Role:', admin.role);
    console.log('   isAdmin:', admin.isAdmin);
    console.log('   userStatus:', admin.userStatus);
    console.log('   Created:', admin.createdAt);

    // Check if admin needs to be fixed
    let needsUpdate = false;
    const updates = {};

    if (admin.role !== 'admin') {
      updates.role = 'admin';
      needsUpdate = true;
      console.log('⚠️  Role needs to be updated to "admin"');
    }

    if (!admin.isAdmin) {
      updates.isAdmin = true;
      needsUpdate = true;
      console.log('⚠️  isAdmin needs to be set to true');
    }

    if (admin.userStatus !== 'approved') {
      updates.userStatus = 'approved';
      needsUpdate = true;
      console.log('⚠️  userStatus needs to be updated to "approved"');
    }

    if (needsUpdate) {
      console.log('\n🔧 Updating admin user...');
      await User.findByIdAndUpdate(admin._id, updates);
      console.log('✅ Admin user updated successfully!');
      
      // Show updated user
      const updatedAdmin = await User.findOne({ email: 'admin@admin.com' });
      console.log('\n📊 Updated admin user details:');
      console.log('   Email:', updatedAdmin.email);
      console.log('   Role:', updatedAdmin.role);
      console.log('   isAdmin:', updatedAdmin.isAdmin);
      console.log('   userStatus:', updatedAdmin.userStatus);
    } else {
      console.log('\n✅ Admin user is properly configured!');
    }

    // Test password
    console.log('\n🔑 Testing password...');
    const bcrypt = require('bcrypt');
    const isPasswordValid = await bcrypt.compare('admin123', admin.password);
    
    if (isPasswordValid) {
      console.log('✅ Password is correct');
    } else {
      console.log('❌ Password is incorrect. Updating password...');
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.findByIdAndUpdate(admin._id, { password: hashedPassword });
      console.log('✅ Password updated to "admin123"');
    }

  } catch (error) {
    console.error('❌ Error:', error.message);
  }

  mongoose.connection.close();
};

fixAdminStatus();

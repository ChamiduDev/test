#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Error Diagnosis Tool');
console.log('=======================\n');

// Check 1: Environment Variables
console.log('1️⃣ Checking Environment Variables...');
try {
  require('dotenv').config();
  const jwtSecret = process.env.JWT_SECRET;
  const mongoUri = process.env.MONGO_URI;
  
  console.log('   JWT_SECRET:', jwtSecret ? `Set (${jwtSecret.length} chars)` : '❌ Not set');
  console.log('   MONGO_URI:', mongoUri ? 'Set' : '❌ Not set');
  console.log('   PORT:', process.env.PORT || '3000 (default)');
  
  if (!jwtSecret) {
    console.log('   💡 Fix: Run npm run setup-jwt');
  }
  if (!mongoUri) {
    console.log('   💡 Fix: Add MONGO_URI to .env file');
  }
} catch (error) {
  console.log('   ❌ Error loading .env file:', error.message);
}

console.log('');

// Check 2: Database Connection
console.log('2️⃣ Testing Database Connection...');
try {
  const connectDB = require('./config/db');
  connectDB().then(() => {
    console.log('   ✅ Database connection successful');
  }).catch((error) => {
    console.log('   ❌ Database connection failed:', error.message);
    console.log('   💡 Fix: Check MongoDB is running and MONGO_URI is correct');
  });
} catch (error) {
  console.log('   ❌ Error testing database:', error.message);
}

console.log('');

// Check 3: Admin User
console.log('3️⃣ Checking Admin User...');
try {
  const mongoose = require('mongoose');
  const User = require('./models/User');
  
  // Wait a bit for DB connection
  setTimeout(async () => {
    try {
      const admin = await User.findOne({ email: 'admin@admin.com' });
      if (admin) {
        console.log('   ✅ Admin user exists');
        console.log('   Status:', admin.userStatus);
        console.log('   isAdmin:', admin.isAdmin);
        
        if (admin.userStatus !== 'approved') {
          console.log('   ⚠️  Admin not approved - run npm run fix-admin');
        }
        if (!admin.isAdmin) {
          console.log('   ⚠️  Admin flag not set - run npm run fix-admin');
        }
      } else {
        console.log('   ❌ Admin user not found');
        console.log('   💡 Fix: Run npm run create-admin');
      }
    } catch (error) {
      console.log('   ❌ Error checking admin user:', error.message);
    }
  }, 1000);
} catch (error) {
  console.log('   ❌ Error loading User model:', error.message);
}

console.log('');

// Check 4: Dependencies
console.log('4️⃣ Checking Dependencies...');
const requiredDeps = ['express', 'mongoose', 'jsonwebtoken', 'bcrypt', 'cors'];
const missingDeps = [];

requiredDeps.forEach(dep => {
  try {
    require(dep);
    console.log(`   ✅ ${dep}`);
  } catch (error) {
    console.log(`   ❌ ${dep} - missing`);
    missingDeps.push(dep);
  }
});

if (missingDeps.length > 0) {
  console.log('   💡 Fix: Run npm install');
}

console.log('');

// Check 5: File Structure
console.log('5️⃣ Checking File Structure...');
const requiredFiles = [
  'index.js',
  'config/db.js',
  'models/User.js',
  'controllers/authController.js',
  'routes/auth.js'
];

requiredFiles.forEach(file => {
  const filePath = path.join(__dirname, file);
  if (fs.existsSync(filePath)) {
    console.log(`   ✅ ${file}`);
  } else {
    console.log(`   ❌ ${file} - missing`);
  }
});

console.log('');

// Check 6: Port Availability
console.log('6️⃣ Checking Port 3000...');
const net = require('net');
const server = net.createServer();
server.listen(3000, () => {
  console.log('   ✅ Port 3000 is available');
  server.close();
}).on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.log('   ❌ Port 3000 is already in use');
    console.log('   💡 Fix: Stop other processes or change PORT in .env');
  } else {
    console.log('   ❌ Port 3000 error:', error.message);
  }
});

console.log('');

// Summary
setTimeout(() => {
  console.log('📋 Summary:');
  console.log('===========');
  console.log('If you see ❌ errors above, follow the 💡 suggestions to fix them.');
  console.log('');
  console.log('🔧 Quick Fix Commands:');
  console.log('   npm run setup-jwt    # Fix JWT_SECRET');
  console.log('   npm run fix-admin    # Fix admin user');
  console.log('   npm run test-login   # Test login');
  console.log('   npm start           # Start server');
  console.log('');
  console.log('🚨 Emergency Reset:');
  console.log('   rm -f .env && npm run setup-jwt && npm run fix-admin');
}, 2000);

#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚕 Ceylon Black Taxi Backend - Replit Setup');
console.log('==========================================\n');

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
if (!fs.existsSync(envPath)) {
  console.log('📝 Creating .env file...');
  
  const envContent = `# Database Configuration
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/ceylon_black_taxi

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_here_${Date.now()}

# Email Configuration (for password reset and notifications)
EMAIL_SERVICE=gmail
EMAIL_USERNAME=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Server Configuration
PORT=3000
NODE_ENV=production

# CORS Configuration
CORS_ORIGIN=*
`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created successfully!');
  console.log('⚠️  Please update the .env file with your actual credentials\n');
} else {
  console.log('✅ .env file already exists\n');
}

// Check if node_modules exists
const nodeModulesPath = path.join(__dirname, 'node_modules');
if (!fs.existsSync(nodeModulesPath)) {
  console.log('📦 Installing dependencies...');
  console.log('Run: npm install\n');
} else {
  console.log('✅ Dependencies already installed\n');
}

console.log('🔧 Next Steps:');
console.log('1. Update the .env file with your MongoDB Atlas connection string');
console.log('2. Set up your email credentials for password reset functionality');
console.log('3. Run: npm install (if not already done)');
console.log('4. Run: npm run seed (to populate initial data)');
console.log('5. Run: npm run create-admin (to create admin user)');
console.log('6. Run: npm start (to start the server)');
console.log('\n🌐 Your API will be available at: https://your-repl-name.your-username.repl.co/api');
console.log('\n📱 Don\'t forget to update the BASE_URL in your Flutter app!');

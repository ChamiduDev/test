#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

console.log('🔐 JWT_SECRET Setup Tool');
console.log('========================\n');

// Generate a secure JWT_SECRET
const generateJWTSecret = () => {
  return crypto.randomBytes(64).toString('hex');
};

// Check if .env file exists
const envPath = path.join(__dirname, '.env');
const jwtSecret = generateJWTSecret();

console.log('🔑 Generated JWT_SECRET:');
console.log(jwtSecret);
console.log('\n📝 Length:', jwtSecret.length, 'characters');
console.log('✅ Cryptographically secure\n');

if (fs.existsSync(envPath)) {
  console.log('📁 .env file already exists');
  
  // Read existing .env file
  const envContent = fs.readFileSync(envPath, 'utf8');
  
  // Check if JWT_SECRET already exists
  if (envContent.includes('JWT_SECRET=')) {
    console.log('⚠️  JWT_SECRET already exists in .env file');
    console.log('💡 You can update it manually or backup the current file first');
    
    // Show current JWT_SECRET (masked)
    const jwtMatch = envContent.match(/JWT_SECRET=(.+)/);
    if (jwtMatch) {
      const currentSecret = jwtMatch[1];
      console.log('📊 Current JWT_SECRET length:', currentSecret.length);
      console.log('🔒 Current JWT_SECRET (first 10 chars):', currentSecret.substring(0, 10) + '...');
    }
  } else {
    console.log('➕ Adding JWT_SECRET to existing .env file...');
    fs.appendFileSync(envPath, `\nJWT_SECRET=${jwtSecret}\n`);
    console.log('✅ JWT_SECRET added to .env file');
  }
} else {
  console.log('📁 Creating new .env file...');
  
  const envContent = `# Database Configuration
MONGO_URI=mongodb://localhost:27017/ceylon_black_taxi

# JWT Configuration
JWT_SECRET=${jwtSecret}

# Email Configuration (for password reset and notifications)
EMAIL_SERVICE=gmail
EMAIL_USERNAME=your_email@gmail.com
EMAIL_PASSWORD=your_app_password

# Server Configuration
PORT=3000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=*
`;

  fs.writeFileSync(envPath, envContent);
  console.log('✅ .env file created with JWT_SECRET');
}

console.log('\n🔧 Next Steps:');
console.log('1. Update EMAIL_USERNAME and EMAIL_PASSWORD in .env file');
console.log('2. Update MONGO_URI if using a different database');
console.log('3. Test the setup: npm run test-login');
console.log('4. For production, generate a new JWT_SECRET');

console.log('\n⚠️  Security Notes:');
console.log('- Keep this JWT_SECRET secure and private');
console.log('- Never commit .env file to version control');
console.log('- Use different JWT_SECRET for each environment');
console.log('- Generate new JWT_SECRET for production deployment');

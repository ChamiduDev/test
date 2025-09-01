#!/usr/bin/env node

const axios = require('axios');

const testAdminLogin = async () => {
  console.log('🧪 Testing Admin Login...\n');

  try {
    // Test admin login
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      email: 'admin@admin.com',
      password: 'admin123'
    });

    console.log('✅ Login successful!');
    console.log('📊 Response:', {
      isAdmin: loginResponse.data.isAdmin,
      userStatus: loginResponse.data.userStatus,
      hasToken: !!loginResponse.data.token
    });

    // Test token verification
    if (loginResponse.data.token) {
      const verifyResponse = await axios.get('http://localhost:3000/api/auth/verify', {
        headers: {
          'x-auth-token': loginResponse.data.token
        }
      });

      console.log('✅ Token verification successful!');
      console.log('📊 Verification response:', verifyResponse.data);
    }

  } catch (error) {
    console.error('❌ Test failed:', error.response?.data || error.message);
    
    if (error.code === 'ECONNREFUSED') {
      console.log('\n💡 Make sure your backend is running:');
      console.log('   cd backend && npm start');
    }
    
    if (error.response?.status === 404) {
      console.log('\n💡 Admin user might not exist. Create it with:');
      console.log('   npm run create-admin');
    }
  }
};

// Check if axios is available
try {
  require('axios');
  testAdminLogin();
} catch (error) {
  console.log('📦 Installing axios...');
  const { execSync } = require('child_process');
  try {
    execSync('npm install axios', { stdio: 'inherit' });
    console.log('✅ Axios installed. Running test...\n');
    testAdminLogin();
  } catch (installError) {
    console.error('❌ Failed to install axios:', installError.message);
  }
}

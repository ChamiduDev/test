#!/usr/bin/env node

const axios = require('axios');

console.log('🧪 Simple Admin Login Test');
console.log('==========================\n');

const testLogin = async () => {
  try {
    console.log('🔍 Testing connection to backend...');
    
    // First, test if backend is reachable
    const response = await axios.get('http://localhost:3000/api/auth/verify', {
      timeout: 5000
    });
    
    console.log('✅ Backend is reachable');
    console.log('📊 Status:', response.status);
    
  } catch (error) {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Backend is not running');
      console.log('💡 Start it with: npm start');
      return;
    }
    
    if (error.response && error.response.status === 401) {
      console.log('✅ Backend is running and API is working (401 is expected without token)');
    } else {
      console.log('❌ Backend error:', error.message);
      return;
    }
  }

  try {
    console.log('\n🔐 Testing admin login...');
    
    const loginResponse = await axios.post('http://localhost:3000/api/auth/login', {
      email: 'admin@admin.com',
      password: 'admin123'
    }, {
      timeout: 5000,
      headers: {
        'Content-Type': 'application/json'
      }
    });

    console.log('✅ Login successful!');
    console.log('📊 Response:', {
      isAdmin: loginResponse.data.isAdmin,
      userStatus: loginResponse.data.userStatus,
      hasToken: !!loginResponse.data.token
    });

  } catch (error) {
    if (error.response) {
      console.log('❌ Login failed:', error.response.data);
      console.log('📊 Status:', error.response.status);
    } else {
      console.log('❌ Network error:', error.message);
    }
  }
};

testLogin();

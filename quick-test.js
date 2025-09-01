#!/usr/bin/env node

const http = require('http');

console.log('🔍 Quick Backend Test');
console.log('=====================\n');

// Test if backend is running
const testBackend = () => {
  const options = {
    hostname: 'localhost',
    port: 3000,
    path: '/api/auth/verify',
    method: 'GET',
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const req = http.request(options, (res) => {
    console.log('✅ Backend is running!');
    console.log('📊 Status:', res.statusCode);
    console.log('🌐 URL: http://localhost:3000');
    
    if (res.statusCode === 401) {
      console.log('✅ API endpoint is working (401 is expected without token)');
    }
  });

  req.on('error', (error) => {
    if (error.code === 'ECONNREFUSED') {
      console.log('❌ Backend is not running');
      console.log('💡 Start it with: npm start');
    } else {
      console.log('❌ Connection error:', error.message);
    }
  });

  req.end();
};

// Wait a moment for server to start, then test
setTimeout(testBackend, 2000);

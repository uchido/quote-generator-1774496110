#!/usr/bin/env node

const { execSync } = require('child_process');

console.log('🧪 Running Weather CLI tests...\n');

// Test 1: Check if help command works
try {
  const helpOutput = execSync('./index.js --help', { encoding: 'utf8' });
  if (helpOutput.includes('weather-cli') && helpOutput.includes('Get current weather')) {
    console.log('✅ Help command works correctly');
  } else {
    console.log('❌ Help command output is incorrect');
  }
} catch (error) {
  console.log('❌ Help command failed:', error.message);
}

// Test 2: Check if hello command works
try {
  const helloOutput = execSync('./index.js hello', { encoding: 'utf8' });
  if (helloOutput.includes('Weather CLI') && helloOutput.includes('Usage')) {
    console.log('✅ Hello command works correctly');
  } else {
    console.log('❌ Hello command output is incorrect');
  }
} catch (error) {
  console.log('❌ Hello command failed:', error.message);
}

console.log('\n🎉 All tests completed!');
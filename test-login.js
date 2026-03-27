import { apiTool } from './tools/pmmcp/pmmcp/login.js';

async function testLogin() {
  try {
    console.log('Calling login with email: Harip@yopmail.com, password: Hari@123');
    const result = await apiTool.function({
      email: 'Harip@yopmail.com',
      password: 'Hari@123'
    });
    console.log('Response:', JSON.stringify(result, null, 2));
  } catch (error) {
    console.error('Error:', error.message);
  }
}

testLogin();

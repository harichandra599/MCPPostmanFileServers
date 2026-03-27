import { apiTool as registerTool } from './tools/pmmcp/pmmcp/register.js';
import { apiTool as loginTool } from './tools/pmmcp/pmmcp/login.js';

async function testRegisterAndLogin() {
  const testEmail = 'Chandup@yopmail.com';
  const testPassword = 'Chandu@123';

  console.log('='.repeat(60));
  console.log('TEST: Register and Login Flow');
  console.log('='.repeat(60));

  // Step 1: Register
  console.log('\n[STEP 1] Registering new user...');
  console.log(`Email: ${testEmail}`);
  console.log(`Password: ${testPassword}`);
  console.log('-'.repeat(60));

  try {
    const registerResult = await registerTool.function({
      email: testEmail,
      password: testPassword
    });
    
    console.log('REGISTRATION STATUS: ✅ SUCCESS');
    console.log('Response:', JSON.stringify(registerResult, null, 2));
  } catch (error) {
    console.log('REGISTRATION STATUS: ❌ FAILED');
    console.error('Error:', error.message);
    return;
  }

  // Step 2: Login
  console.log('\n[STEP 2] Logging in with registered credentials...');
  console.log(`Email: ${testEmail}`);
  console.log(`Password: ${testPassword}`);
  console.log('-'.repeat(60));

  try {
    const loginResult = await loginTool.function({
      email: testEmail,
      password: testPassword
    });

    console.log('LOGIN STATUS: ✅ SUCCESS');
    console.log('Response:', JSON.stringify(loginResult, null, 2));
    
    // Extract and display token info
    if (loginResult.token) {
      console.log('\n' + '='.repeat(60));
      console.log('SUMMARY');
      console.log('='.repeat(60));
      console.log(`User ID: ${loginResult.user.id}`);
      console.log(`Email: ${loginResult.user.email}`);
      console.log(`Authorization Token: ${loginResult.token.substring(0, 50)}...`);
      console.log('='.repeat(60));
    }
  } catch (error) {
    console.log('LOGIN STATUS: ❌ FAILED');
    console.error('Error:', error.message);
  }
}

testRegisterAndLogin();

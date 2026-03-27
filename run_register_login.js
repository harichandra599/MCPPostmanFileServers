import { apiTool as registerTool } from './tools/pmmcp/pmmcp/register.js';
import { apiTool as loginTool } from './tools/pmmcp/pmmcp/login.js';

async function run() {
  const testEmail = 'Prasadp@yopmail.com';
  const testPassword = 'prasad@123';

  console.log('=== RUNNING register/login with extracted credentials ===');

  try {
    const registerResult = await registerTool.function({ email: testEmail, password: testPassword });
    console.log('REGISTRATION SUCCESS', registerResult);
  } catch (e) {
    console.error('REGISTRATION FAILED', e.message || e);
    return;
  }

  try {
    const loginResult = await loginTool.function({ email: testEmail, password: testPassword });
    console.log('LOGIN SUCCESS', loginResult);
  } catch (e) {
    console.error('LOGIN FAILED', e.message || e);
  }
}

run();
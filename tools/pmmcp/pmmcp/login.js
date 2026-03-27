/**
 * Authenticates users by verifying credentials and initiating a session.
 * 
 * This tool uses postman-runtime to execute the request,
 * ensuring full compatibility with Postman collections.
 */
import { executeRequest } from '../../../lib/postmanExecutor.js';

// Original Postman request definition
const requestDefinition = {
  "name": "login",
  "request": {
    "method": "POST",
    "url": {
      "raw": "https://api.eventhub.rahulshettyacademy.com/api/auth/login",
      "protocol": "https",
      "host": [
        "api",
        "eventhub",
        "rahulshettyacademy",
        "com"
      ],
      "path": [
        "api",
        "auth",
        "login"
      ]
    },
    "header": [],
    "body": {
      "mode": "raw",
      "raw": "{\r\n  \"email\": \"rahulshettyacademy\",\r\n  \"password\": \"earning@830$3mK2\"\r\n}",
      "options": {
        "raw": {
          "language": "json"
        }
      }
    },
    "auth": null
  }
};

// Collection variables (will be merged with environment)
const collectionVariables = [];

/**
 * Executes the API request
 *
 * @param {Object} args - Function arguments with email and password
 * @returns {Promise<Object>} API response
 */
const executeFunction = async ({ email, password }) => {
  // Create a modified request definition with the provided credentials
  const modifiedRequest = JSON.parse(JSON.stringify(requestDefinition));
  modifiedRequest.request.body.raw = JSON.stringify({
    email: email || "rahulshettyacademy",
    password: password || "earning@830$3mK2"
  });
  
  return executeRequest(modifiedRequest, {}, collectionVariables);
};

/**
 * Tool definition for login
 */
export const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'login',
      description: 'Authenticates users by verifying credentials and initiating a session.',
      parameters: {
        type: 'object',
        properties: {
          email: {
            type: 'string',
            description: 'User email address'
          },
          password: {
            type: 'string',
            description: 'User password'
          }
        },
        required: ['email', 'password']
      }
    }
  }
};

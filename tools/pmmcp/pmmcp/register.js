/**
 * Handles user registration by creating new user accounts.
 * 
 * This tool uses postman-runtime to execute the request,
 * ensuring full compatibility with Postman collections.
 */
import { executeRequest } from '../../../lib/postmanExecutor.js';

// Original Postman request definition
const requestDefinition = {
  "name": "register",
  "request": {
    "method": "POST",
    "url": {
      "raw": "https://api.eventhub.rahulshettyacademy.com/api/auth/register",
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
        "register"
      ]
    },
    "header": [],
    "body": {
      "mode": "raw",
      "raw": "{\r\n  \"email\": \"Harip@yopmail.com\",\r\n  \"password\": \"Hari@123\"\r\n}",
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
    email: email || "Harip@yopmail.com",
    password: password || "Hari@123"
  });
  
  return executeRequest(modifiedRequest, {}, collectionVariables);
};

/**
 * Tool definition for register
 */
export const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'register',
      description: 'Handles user registration by creating new user accounts.',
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

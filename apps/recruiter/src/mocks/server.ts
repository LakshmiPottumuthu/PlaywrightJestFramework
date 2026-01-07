import { setupServer } from 'msw/node';

import { handlers } from './handlers';

// This server will intercept requests in Node.js
export const server = setupServer(...handlers);

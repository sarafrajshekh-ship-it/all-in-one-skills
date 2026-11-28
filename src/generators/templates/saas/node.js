#!/usr/bin/env node
/**
 * saas/node.js - SaaS backend (Node.js) template for the scaffolding engine.
 *
 * Generates a complete Express + Prisma + JWT + bcrypt SaaS starter backend
 * including:
 *   - package.json - Express, Prisma, JWT, bcrypt dependencies
 *   - server.js - Express entry point
 *   - routes/auth.js - Authentication routes (register, login)
 *   - routes/api.js - Protected API routes
 *   - middleware/auth.js - JWT authentication middleware
 *   - prisma/schema.prisma - Prisma data model (User)
 *   - .env.example - Example environment variables
 *
 * All output is CommonJS (require / module.exports). Returns an array of
 * { path, contents } file descriptors consumed by scaffold.js.
 */

const path = require('path');

/**
 * Generate the file list for a Node.js SaaS backend.
 *
 * @param {object} options - normalized options from scaffold.js
 * @returns {array} array of { path, contents } descriptors
 */
function generate(options) {
  const projectName = options.projectName || 'saas-backend';
  const description = options.description || 'A Node.js SaaS backend';
  const version = options.version || '1.0.0';
  const author = options.author || '';
  const license = options.license || 'ISC';

  const files = [];

  // ---------------------------------------------------------------------------
  // package.json
  // ---------------------------------------------------------------------------
  files.push({
    path: 'package.json',
    contents: JSON.stringify(
      {
        name: projectName.toLowerCase().replace(/\s+/g, '-'),
        version: version,
        description: description,
        main: 'server.js',
        scripts: {
          start: 'node server.js',
          dev: 'node server.js',
          prisma: 'prisma',
          generate: 'prisma generate',
          migrate: 'prisma migrate dev',
          studio: 'prisma studio',
        },
        dependencies: {
          express: '^4.18.2',
          prisma: '^5.0.0',
          '@prisma/client': '^5.0.0',
          jsonwebtoken: '^9.0.0',
          bcryptjs: '^2.4.3',
          cors: '^2.8.5',
          dotenv: '^16.0.0',
        },
        devDependencies: {
          nodemon: '^3.0.0',
        },
        author: author,
        license: license,
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // .env.example
  // ---------------------------------------------------------------------------
  files.push({
    path: '.env.example',
    contents: `# Environment variables for ${projectName}
# Copy this file to .env and fill in your values.

# Application
PORT=3000
NODE_ENV=development

# Database (Prisma / PostgreSQL example)
DATABASE_URL="postgresql://user:password@localhost:5432/saas_db?schema=public"

# JWT
JWT_SECRET="replace-with-a-strong-random-secret"
JWT_EXPIRES_IN="7d"

# Bcrypt
BCRYPT_SALT_ROUNDS=10
`,
  });

  // ---------------------------------------------------------------------------
  // prisma/schema.prisma
  // ---------------------------------------------------------------------------
  files.push({
    path: 'prisma/schema.prisma',
    contents: `// prisma/schema.prisma - Prisma data model for the SaaS backend.
//
// Defines the User model used for authentication and authorization.
// Run:
//   npx prisma generate      (generate Prisma Client)
//   npx prisma migrate dev     (create and apply migrations)
//   npx prisma studio          (open the Prisma data browser)

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String
  name      String?
  role      String   @default("user")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("users")
}
`,
  });

  // ---------------------------------------------------------------------------
  // server.js - Express entry point
  // ---------------------------------------------------------------------------
  files.push({
    path: 'server.js',
    contents: `/**
 * server.js - Express application entry point.
 *
 * Configures middleware (cors, json), mounts the auth and api routers,
 * starts the HTTP server, and handles graceful shutdown.
 *
 * @flow
 */

require('dotenv').config();

const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 3000;

// --- Middleware ---
app.use(cors());
app.use(express.json());

// Request logger (simple)
app.use((req, res, next) => {
  console.log('[' + new Date().toISOString() + '] ' + req.method + ' ' + req.originalUrl);
  next();
});

// --- Routes ---
app.use('/auth', authRoutes);
app.use('/api', apiRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

// Error handler
app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(500).json({ error: 'Internal server error' });
});

const server = app.listen(PORT, () => {
  console.log(\`${projectName} server running on http://localhost:\${PORT}\`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM received, shutting down...');
  server.close(() => {
    console.log('Server closed');
  });
});

process.on('SIGINT', () => {
  console.log('SIGINT received, shutting down...');
  server.close(() => {
    console.log('Server closed');
  });
});

module.exports = app;
`,
  });

  // ---------------------------------------------------------------------------
  // routes/auth.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'routes/auth.js',
    contents: `/**
 * routes/auth.js - Authentication routes.
 *
 * POST /auth/register - creates a new user (hashed password).
 * POST /auth/login    - validates credentials and returns a JWT.
 *
 * Requires the Prisma Client and bcryptjs/jsonwebtoken modules.
 *
 * @flow
 */

const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';
const SALT_ROUNDS = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

/**
 * POST /auth/register
 * Body: { email, password, name? }
 */
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required' });
    }

    // Check for existing user
    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json({ error: 'email already registered' });
    }

    // Hash password and create user
    const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
    const user = await prisma.user.create({
      data: { email, password: hashedPassword, name },
    });

    // Issue JWT
    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.status(201).json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'registration failed' });
  }
});

/**
 * POST /auth/login
 * Body: { email, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ error: 'email and password are required' });
    }

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return res.status(401).json({ error: 'invalid credentials' });
    }

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ error: 'invalid credentials' });
    }

    const token = jwt.sign(
      { userId: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );

    return res.json({
      user: { id: user.id, email: user.email, name: user.name, role: user.role },
      token,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'login failed' });
  }
});

module.exports = router;
`,
  });

  // ---------------------------------------------------------------------------
  // routes/api.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'routes/api.js',
    contents: `/**
 * routes/api.js - Protected API routes.
 *
 * All routes require a valid JWT (see middleware/auth.js).
 *
 * GET    /api/me          - returns the authenticated user's profile
 * GET    /api/users       - lists all users (admin-only example)
 * GET    /api/profile/:id - returns a single user by id
 *
 * @flow
 */

const express = require('express');
const jwt = require('jsonwebtoken');
const { PrismaClient } = require('@prisma/client');
const authenticate = require('../middleware/auth');

const router = express.Router();
const prisma = new PrismaClient();

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

/**
 * GET /api/me - current user profile
 */
router.get('/me', authenticate, async (req, res) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    if (!user) {
      return res.status(404).json({ error: 'user not found' });
    }
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'failed to fetch profile' });
  }
});

/**
 * GET /api/users - list users (example admin route)
 */
router.get('/users', authenticate, async (req, res) => {
  try {
    // Simple role check example
    if (req.user.role !== 'admin') {
      return res.status(403).json({ error: 'admin access required' });
    }
    const users = await prisma.user.findMany({
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    return res.json(users);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'failed to list users' });
  }
});

/**
 * GET /api/profile/:id - single user profile
 */
router.get('/profile/:id', authenticate, async (req, res) => {
  try {
    const { id } = req.params;
    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, email: true, name: true, role: true, createdAt: true },
    });
    if (!user) {
      return res.status(404).json({ error: 'user not found' });
    }
    return res.json(user);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'failed to fetch profile' });
  }
});

module.exports = router;
`,
  });

  // ---------------------------------------------------------------------------
  // middleware/auth.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'middleware/auth.js',
    contents: `/**
 * middleware/auth.js - JWT authentication middleware.
 *
 * Verifies the Authorization: Bearer <token> header and attaches the
 * decoded payload to req.user. Returns 401 when the token is missing or
 * invalid.
 *
 * @flow
 */

const jwt = require('jsonwebtoken');

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';

/**
 * authenticate - Express middleware to protect routes.
 *
 * @param {object} req - Express request object
 * @param {object} res - Express response object
 * @param {function} next - Express next function
 * @returns {void}
 */
function authenticate(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'missing or invalid authorization header' });
    }

    const token = authHeader.slice(7).trim();

    const decoded = jwt.verify(token, JWT_SECRET);

    // Attach decoded payload to the request for downstream handlers.
    req.user = {
      userId: decoded.userId || decoded.sub,
      email: decoded.email,
      role: decoded.role || 'user',
    };

    next();
  } catch (err) {
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ error: 'token expired' });
    }
    if (err.name === 'JsonWebTokenError') {
      return res.status(401).json({ error: 'invalid token' });
    }
    return res.status(401).json({ error: 'authentication failed' });
  }
}

module.exports = authenticate;
`,
  });

  // ---------------------------------------------------------------------------
  // README.md
  // ---------------------------------------------------------------------------
  files.push({
    path: 'README.md',
    contents: `# ${projectName}

${description}

A Node.js SaaS backend generated by the all-in-one-skills CLI using Express,
Prisma, JWT, and bcrypt.

## Getting Started

### Install dependencies

\`\`\`bash
npm install
\`\`\`

### Configure environment

\`\`\`bash
cp .env.example .env
# Edit .env with your DATABASE_URL, JWT_SECRET, etc.
\`\`\`

### Generate Prisma Client and run migrations

\`\`\`bash
npm run generate
npm run migrate
\`\`\`

### Start the server

\`\`\`bash
npm start
\`\`\`

### Development (with nodemon)

\`\`\`bash
npm run dev
\`\`\`

## API Endpoints

| Method | Endpoint        | Description           | Auth |
|--------|-----------------|-----------------------|------|
| GET    | /health         | Health check          | No   |
| POST   | /auth/register  | Register a new user   | No   |
| POST   | /auth/login     | Login and get JWT     | No   |
| GET    | /api/me         | Current user profile  | Yes  |
| GET    | /api/users      | List users (admin)    | Yes  |
| GET    | /api/profile/:id| User profile by id    | Yes  |

## Project Structure

- \`server.js\` - Express entry point
- \`routes/auth.js\` - Authentication routes
- \`routes/api.js\` - Protected API routes
- \`middleware/auth.js\` - JWT authentication middleware
- \`prisma/schema.prisma\` - Prisma data model
- \`.env.example\` - Example environment variables
- \`package.json\` - Project metadata and dependencies

## License

${license}
`,
  });

  return files;
}

module.exports = {
  generate,
};

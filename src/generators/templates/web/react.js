#!/usr/bin/env node
/**
 * react.js - React + Vite web template for the scaffolding engine.
 *
 * Generates a complete React starter project using Vite including:
 *   - index.html - HTML entry point
 *   - App.jsx - Root React component
 *   - main.jsx - React DOM entry point
 *   - package.json - React, Vite dependencies
 *   - vite.config.js - Vite configuration
 *   - index.css - Basic styles
 *   - components/ - Basic component structure
 *
 * All output is CommonJS (require / module.exports). Returns an array of
 * { path, contents } file descriptors consumed by scaffold.js.
 */

const path = require('path');

/**
 * Generate the file list for a React + Vite project.
 *
 * @param {object} options - normalized options from scaffold.js
 * @returns {array} array of { path, contents } descriptors
 */
function generate(options) {
  const projectName = options.projectName || 'my-react-app';
  const description = options.description || 'A React application';
  const version = options.version || '1.0.0';
  const author = options.author || '';
  const license = options.license || 'MIT';

  const files = [];

  // ---------------------------------------------------------------------------
  // package.json
  // ---------------------------------------------------------------------------
  files.push({
    path: 'package.json',
    contents: JSON.stringify(
      {
        name: projectName.toLowerCase().replace(/\s+/g, '-'),
        private: true,
        version: version,
        type: 'module',
        description: description,
        scripts: {
          dev: 'vite',
          build: 'vite build',
          preview: 'vite preview',
          lint: 'eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0',
        },
        dependencies: {
          react: '^18.2.0',
          'react-dom': '^18.2.0',
        },
        devDependencies: {
          '@types/react': '^18.2.0',
          '@types/react-dom': '^18.2.0',
          '@vitejs/plugin-react': '^4.2.0',
          autoprefixer: '^10.4.0',
          postcss: '^8.4.0',
          tailwindcss: '^3.3.0',
          vite: '^5.0.0',
          eslint: '^8.45.0',
          'eslint-plugin-react': '^7.32.0',
          'eslint-plugin-react-hooks': '^4.6.0',
          'eslint-plugin-refresh': '^0.4.0',
        },
        author: author,
        license: license,
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // index.html
  // ---------------------------------------------------------------------------
  files.push({
    path: 'index.html',
    contents: `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${description}" />
    <title>${projectName}</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
`,
  });

  // ---------------------------------------------------------------------------
  // vite.config.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'vite.config.js',
    contents: `/**
 * vite.config.js - Vite configuration for the React project.
 *
 * Vite is a fast build tool and dev server. This config registers the
 * React plugin, sets the project root, and configures the build output.
 *
 * @type {import('vite').UserConfig}
 */

import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      // Allow @/ imports to resolve to the src directory.
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: 'dist',
    sourcemap: true,
  },
});
`,
  });

  // ---------------------------------------------------------------------------
  // main.jsx - React DOM entry point
  // ---------------------------------------------------------------------------
  files.push({
    path: 'src/main.jsx',
    contents: `/**
 * main.jsx - React DOM entry point.
 *
 * Bootstraps the React application by rendering <App /> into the #root
 * element in index.html. Uses React 18's createRoot API for concurrent
 * rendering.
 *
 * @flow
 */

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
`,
  });

  // ---------------------------------------------------------------------------
  // App.jsx - Root component
  // ---------------------------------------------------------------------------
  files.push({
    path: 'src/App.jsx',
    contents: `/**
 * App.jsx - Root React component.
 *
 * The top-level application component. Demonstrates state usage with a
 * counter and renders navigation links to other example views.
 *
 * @flow
 */

import { useState } from 'react';

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Welcome to ${projectName}</h1>
        <p>
          Vite + React starter generated by all-in-one-skills.
        </p>
        <button
          className="counter-button"
          onClick={() => setCount((c) => c + 1)}
        >
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR.
        </p>
      </header>
    </div>
  );
}

export default App;
`,
  });

  // ---------------------------------------------------------------------------
  // index.css - Basic styles
  // ---------------------------------------------------------------------------
  files.push({
    path: 'src/index.css',
    contents: `/**
 * index.css - Global styles for the React application.
 *
 * Provides base typography, colors, and utility classes used by components.
 */

/* Tailwind directives (uncomment if using Tailwind via PostCSS) */
/* @tailwind base; */
/* @tailwind components; */
/* @tailwind utilities; */

:root {
  font-family: Inter, system-ui, Avenir, Helvetica, Arial, sans-serif;
  line-height: 1.5;
  font-weight: 400;

  color-scheme: light dark;
  color: rgba(255, 255, 255, 0.87);
  background-color: #242424;

  font-synthesis: none;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

a {
  font-weight: 500;
  color: #646cff;
  text-decoration: inherit;
}
a:hover {
  color: #535bf2;
}

body {
  margin: 0;
  display: flex;
  place-items: center;
  min-width: 320px;
  min-height: 100vh;
}

#root {
  margin: 0 auto;
  text-align: center;
}

.App {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
}

.App-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 3rem 2rem;
  border-radius: 16px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
}

.counter-button {
  margin-top: 1.5rem;
  padding: 0.75rem 1.5rem;
  font-size: 1rem;
  font-weight: 600;
  color: white;
  background: #3b82f6;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s;
}

.counter-button:hover {
  background: #2563eb;
}

code {
  font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    'Liberation Mono', 'Courier New', monospace;
  font-size: 0.9em;
  background: rgba(255, 255, 255, 0.1);
  padding: 0.2em 0.4em;
  border-radius: 4px;
}

h1 {
  font-size: 2.5rem;
  margin: 0 0 1rem 0;
}

p {
  margin: 0.5rem 0;
  opacity: 0.9;
}
`,
  });

  // ---------------------------------------------------------------------------
  // components/Welcome.jsx - basic component structure
  // ---------------------------------------------------------------------------
  files.push({
    path: 'src/components/Welcome.jsx',
    contents: `/**
 * components/Welcome.jsx - Basic reusable component.
 *
 * A presentational component that renders a greeting message. Demonstrates
 * the component folder structure convention used by this template.
 *
 * @param {string} name - Name to display in the greeting.
 * @returns {React.ReactElement}
 *
 * @flow
 */

export default function Welcome({ name }) {
  return (
    <div className="welcome-card">
      <h2>Hello, {name}!</h2>
      <p>This component lives in src/components/Welcome.jsx</p>
    </div>
  );
}

Welcome.defaultProps = {
  name: 'Developer',
};
`,
  });

  // ---------------------------------------------------------------------------
  // README.md
  // ---------------------------------------------------------------------------
  files.push({
    path: 'README.md',
    contents: `# ${projectName}

${description}

A React + Vite web application generated by the all-in-one-skills CLI.

## Getting Started

### Install dependencies

\`\`\`bash
npm install
\`\`\`

### Start the development server

\`\`\`bash
npm run dev
\`\`\`

### Build for production

\`\`\`bash
npm run build
\`\`\`

### Preview the production build

\`\`\`bash
npm run preview
\`\`\`

## Project Structure

- \`index.html\` - HTML entry point
- \`src/main.jsx\` - React DOM entry point
- \`src/App.jsx\` - Root React component
- \`src/index.css\` - Global styles
- \`src/components/Welcome.jsx\` - Example reusable component
- \`vite.config.js\` - Vite configuration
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

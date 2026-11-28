#!/usr/bin/env node
/**
 * nextjs.js - Next.js web template for the scaffolding engine.
 *
 * Generates a complete Next.js starter project using the App Router including:
 *   - package.json - Next.js, React, React DOM dependencies
 *   - app/layout.tsx - Root layout
 *   - app/page.tsx - Home page
 *   - next.config.js - Next.js configuration
 *   - tailwind.config.js - Tailwind CSS configuration
 *   - postcss.config.js - PostCSS configuration
 *   - globals.css - Global styles
 *
 * All output is CommonJS (require / module.exports). Returns an array of
 * { path, contents } file descriptors consumed by scaffold.js.
 */

const path = require('path');

/**
 * Generate the file list for a Next.js project.
 *
 * @param {object} options - normalized options from scaffold.js
 * @returns {array} array of { path, contents } descriptors
 */
function generate(options) {
  const projectName = options.projectName || 'my-nextjs-app';
  const description = options.description || 'A Next.js application';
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
        description: description,
        scripts: {
          dev: 'next dev',
          build: 'next build',
          start: 'next start',
          lint: 'next lint',
        },
        dependencies: {
          next: '^14.0.0',
          react: '^18.2.0',
          'react-dom': '^18.2.0',
        },
        devDependencies: {
          '@types/node': '^20.0.0',
          '@types/react': '^18.2.0',
          autoprefixer: '^10.4.0',
          postcss: '^8.4.0',
          tailwindcss: '^3.3.0',
          typescript: '^5.0.0',
          eslint: '^8.0.0',
          'eslint-config-next': '^14.0.0',
        },
        author: author,
        license: license,
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // next.config.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'next.config.js',
    contents: `/**
 * next.config.js - Next.js configuration.
 *
 * Configures the Next.js framework: React strict mode, image domains,
 * output mode, and experimental features.
 *
 * @type {import('next').NextConfig}
 */

const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  // Uncomment and configure image domains as needed.
  // images: {
  //   domains: ['example.com'],
  // },

  // Uncomment to enable static exports (e.g. for hosting on static hosts).
  // output: 'export',
};

module.exports = nextConfig;
`,
  });

  // ---------------------------------------------------------------------------
  // tailwind.config.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'tailwind.config.js',
    contents: `/**
 * tailwind.config.js - Tailwind CSS configuration.
 *
 * Defines the content paths Tailwind should scan for class names, the
 * theme customization, and any plugins.
 *
 * @type {import('tailwindcss').Config}
 */

module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#64748b',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
`,
  });

  // ---------------------------------------------------------------------------
  // postcss.config.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'postcss.config.js',
    contents: `/**
 * postcss.config.js - PostCSS configuration.
 *
 * Runs Tailwind CSS and Autoprefixer through PostCSS during the build.
 *
 * @type {import('postcss-load-config').Config}
 */

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`,
  });

  // ---------------------------------------------------------------------------
  // tsconfig.json
  // ---------------------------------------------------------------------------
  files.push({
    path: 'tsconfig.json',
    contents: JSON.stringify(
      {
        compilerOptions: {
          lib: ['dom', 'dom.iterable', 'esnext'],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: 'esnext',
          moduleResolution: 'bundler',
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: 'preserve',
          incremental: true,
          plugins: [
            {
              name: 'next',
            },
          ],
          paths: {
            '@/*': ['./*'],
          },
        },
        include: ['next-env.d.ts', '**/*.ts', '**/*.tsx', '.next/types/**/*.ts'],
        exclude: ['node_modules'],
      },
      null,
      2
    ),
  });

  // ---------------------------------------------------------------------------
  // app/layout.tsx - Root layout
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/layout.tsx',
    contents: `/**
 * app/layout.tsx - Root layout for the Next.js App Router.
 *
 * The root layout is shared across all pages. It sets the HTML <html> and
 * <body> tags and includes global styles. Children are rendered via the
 * {children} prop. This layout persists across route changes.
 *
 * @flow
 */

import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '${projectName}',
  description: '${description}',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.className}>
      <body>{children}</body>
    </html>
  );
}
`,
  });

  // ---------------------------------------------------------------------------
  // app/page.tsx - Home page
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/page.tsx',
    contents: `/**
 * app/page.tsx - Home page route ("/").
 *
 * The default page rendered at the root route. Next.js App Router uses
 * file-system routing: app/page.tsx maps to /, app/about/page.tsx to
 * /about, etc.
 *
 * @flow
 */

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full flex flex-col items-center justify-between gap-4 p-6 md:flex-row md:gap-6 md:rounded-2xl md:border md:border-white/20 md:shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_4px_5px_-4px_rgba(0,0,0,0.1),0px_8px_10px_-7px_rgba(0,0,0,0.1)] md:bg-white/[0.03] md:backdrop-blur-md">
        <h1 className="text-4xl tracking-tight font-extrabold text-white md:text-6xl">
          Welcome to <span className="block text-primary-500">${projectName}</span>
        </h1>
        <p className="max-w-xl text-xl text-gray-300">
          Next.js + Tailwind starter generated by all-in-one-skills.
        </p>
        <div className="flex flex-col gap-4 md:flex-row">
          <a
            href="https://nextjs.org/docs"
            className="group relative flex max-w-fit flex-col items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.05] px-6 py-3 text-sm font-medium text-gray-200 transition-all hover:bg-white/[0.1]"
          >
            <span>Documentation</span>
          </a>
          <a
            href="https://nextjs.org/learn"
            className="group relative flex max-w-fit flex-col items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/[0.05] px-6 py-3 text-sm font-medium text-gray-200 transition-all hover:bg-white/[0.1]"
          >
            <span>Tutorial</span>
          </a>
        </div>
      </div>
    </main>
  );
}
`,
  });

  // ---------------------------------------------------------------------------
  // app/globals.css - Global styles with Tailwind directives
  // ---------------------------------------------------------------------------
  files.push({
    path: 'app/globals.css',
    contents: `/**
 * app/globals.css - Global styles for the Next.js application.
 *
 * Imports Tailwind's base, components, and utilities layers, and defines
 * custom CSS variables used throughout the theme.
 */

@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 0 0% 100%;
    --foreground: 222.2 84% 4.9%;
  }

  body {
    background-color: hsl(var(--background));
    color: hsl(var(--foreground));
    font-family: 'Inter', system-ui, sans-serif;
  }
}
`,
  });

  // ---------------------------------------------------------------------------
  // next-env.d.ts - TypeScript declaration for Next.js
  // ---------------------------------------------------------------------------
  files.push({
    path: 'next-env.d.ts',
    contents: `/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited.
// see https://nextjs.org/docs/basic-features/typescript for more information.
`,
  });

  // ---------------------------------------------------------------------------
  // README.md
  // ---------------------------------------------------------------------------
  files.push({
    path: 'README.md',
    contents: `# ${projectName}

${description}

A Next.js web application generated by the all-in-one-skills CLI using the App Router and Tailwind CSS.

## Getting Started

### Install dependencies

\`\`\`bash
npm install
\`\`\`

### Run the development server

\`\`\`bash
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build for production

\`\`\`bash
npm run build
\`\`\`

### Start the production server

\`\`\`bash
npm start
\`\`\`

## Project Structure

- \`package.json\` - Project metadata and dependencies
- \`next.config.js\` - Next.js configuration
- \`tailwind.config.js\` - Tailwind CSS configuration
- \`postcss.config.js\` - PostCSS configuration
- \`tsconfig.json\` - TypeScript configuration
- \`app/layout.tsx\` - Root layout (shared across pages)
- \`app/page.tsx\` - Home page route ("/")
- \`app/globals.css\` - Global styles with Tailwind directives
- \`next-env.d.ts\` - Next.js TypeScript declarations

Learn more:

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## License

${license}
`,
  });

  return files;
}

module.exports = {
  generate,
};

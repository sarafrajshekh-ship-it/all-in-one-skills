#!/usr/bin/env node
const { Command } = require('commander');
const fs = require('fs');
const path = require('path');

const program = new Command();

program
  .name('all-in-one-skills')
  .description('All-in-One Skills CLI - build production-ready apps from natural language')
  .version('3.0.0');

const resolveProjectDir = (dir) => path.resolve(dir || process.cwd());

program
  .command('skills')
  .description('Display skills documentation')
  .action(() => {
    const skillsPath = path.join(__dirname, '../docs/ALL_IN_ONE_SKILLS.md');
    try {
      console.log(fs.readFileSync(skillsPath, 'utf8'));
    } catch (error) {
      console.error('Error reading skills file:', error.message);
      process.exit(1);
    }
  });

program
  .command('guides')
  .description('List available development guides')
  .action(() => {
    const guidesPath = path.join(__dirname, '../docs');
    try {
      const files = fs.readdirSync(guidesPath);
      console.log('Available guides:\n');
      files.filter(f => f.endsWith('.md')).forEach(f => console.log('- ' + f.replace('.md', '')));
    } catch (error) {
      console.error('Error reading guides:', error.message);
      process.exit(1);
    }
  });

program
  .command('init <idea>')
  .description('Parse a natural language app idea and scaffold a project')
  .option('-o, --output <dir>', 'Output directory (default: current directory)')
  .option('-t, --tech <stack>', 'Preferred tech stack (e.g. react, nextjs, expo, react-native, node)')
  .action((idea, options) => {
    try {
      const { parseIdea } = require('./agents/parser');
      const { divideTasks } = require('./agents/task-divider');
      const { scaffoldProject } = require('./generators/scaffold');
      const outputDir = options.output || process.cwd();
      const parsed = parseIdea(idea);
      if (options.tech) parsed.techStack = [options.tech];
      console.log('\n=== Parsed Idea ===');
      console.log('Input: ' + parsed.rawInput);
      console.log('Project Type: ' + parsed.projectType);
      console.log('Platform: ' + parsed.platform);
      console.log('Features: ' + (parsed.features.join(', ') || 'none'));
      console.log('Tech Stack: ' + (parsed.techStack.join(', ') || 'auto-detected'));
      console.log('Complexity: ' + parsed.complexity);
      console.log('Target Audience: ' + (parsed.targetAudience || 'general'));
      console.log('Monetization: ' + (parsed.monetization || 'none'));
      const tasks = divideTasks(parsed);
      console.log('\n=== Agent Tasks ===');
      tasks.forEach(t => console.log('[' + t.id + '] ' + t.agent + ' - ' + t.description + (t.dependencies.length ? ' (depends: ' + t.dependencies.join(', ') + ')' : '')));
      const templateMap = {
        mobile: { 'react-native': 'react-native', reactnative: 'react-native', 'react native': 'react-native', expo: 'expo' },
        web: { react: 'react', nextjs: 'nextjs', next: 'nextjs' },
        saas: { node: 'node', express: 'node' },
        game: {}
      };
      const category = parsed.projectType;
      const preferred = (options.tech || (parsed.techStack[0] || '')).toLowerCase();
      const template = templateMap[category] && templateMap[category][preferred];
      if (template) {
        console.log('\n=== Scaffolding Project ===');
        const result = scaffoldProject({ projectName: parsed.projectType + '-' + Date.now(), projectType: parsed.projectType, platform: template, features: parsed.features, techStack: [template] }, outputDir);
        if (result.success) {
          console.log('Scaffolded ' + result.filesCreated.length + ' files to ' + outputDir);
          result.filesCreated.forEach(f => console.log('  + ' + f));
          if (result.errors.length) { console.log('\nWarnings:'); result.errors.forEach(e => console.log('  ! ' + e)); }
        } else {
          console.error('Scaffolding failed:'); result.errors.forEach(e => console.error('  - ' + e)); process.exit(1);
        }
      } else {
        console.log('\nNo matching template for: ' + category + '/' + preferred);
        console.log('Available templates: mobile(expo, react-native), web(react, nextjs), saas(node)');
        console.log('Use -t to specify, e.g. all-in-one-skills init "my app" -t expo');
      }
    } catch (error) {
      console.error('Init failed:', error.message); process.exit(1);
    }
  });

program
  .command('build [dir]')
  .description('Build a project using the build pipeline')
  .action(async (dir) => {
    try {
      const { BuildPipeline } = require('./build/pipeline');
      const projectDir = resolveProjectDir(dir);
      const pipeline = new BuildPipeline();
      const result = await pipeline.runCI({ projectDir: projectDir });
      if (result.success) {
        console.log('Build succeeded!'); console.log('Steps: ' + result.stages.map(s => s.step).join(', '));
        if (result.artifacts && result.artifacts.length) { console.log('Artifacts:'); result.artifacts.forEach(a => console.log('  - ' + a)); }
      } else {
        console.error('Build failed:'); console.error('  - ' + result.errors); process.exit(1);
      }
    } catch (error) {
      console.error('Build command failed:', error.message); process.exit(1);
    }
  });

program
  .command('deploy <platform>')
  .description('Deploy a project to a platform')
  .option('-d, --dir <dir>', 'Project directory (default: current directory)')
  .option('-c, --config <file>', 'Deploy config JSON file')
  .action((platform, options) => {
    try {
      const { BuildPipeline } = require('./build/pipeline');
      const projectDir = resolveProjectDir(options.dir);
      const pipeline = new BuildPipeline();
      let config = {};
      if (options.config) { try { config = JSON.parse(fs.readFileSync(options.config, 'utf8')); } catch (e) { console.error('Invalid config file:', e.message); process.exit(1); } }
      const result = pipeline.runDeploy(platform, projectDir, config);
      if (result.success) { console.log('Deploy to ' + platform + ' succeeded!'); if (result.output) console.log(result.output); }
      else { console.error('Deploy to ' + platform + ' failed:'); console.error('  - ' + result.errors); process.exit(1); }
    } catch (error) {
      console.error('Deploy command failed:', error.message); process.exit(1);
    }
  });

program
  .command('token <action>')
  .description('Manage encrypted API tokens (store/get/delete/list)')
  .option('-s, --service <name>', 'Service name (e.g. github, vercel, expo)')
  .option('-t, --token <value>', 'Token value (required for store)')
  .action(async (action, options) => {
    try {
      const { TokenManager } = require('./storage/token-manager');
      const tm = new TokenManager();
      const service = options.service;
      const token = options.token;

      switch (action) {
        case 'store': {
          if (!service || !token) {
            console.error('Service and token required for store action.');
            console.error('Usage: all-in-one-skills token store -s <service> -t <token>');
            process.exit(1);
          }
          const result = await tm.storeToken(service, token);
          if (!result.success) {
            console.error('Failed to store token:', result.error);
            process.exit(1);
          }
          console.log('Token stored securely for service: ' + service);
          break;
        }
        case 'get': {
          if (!service) {
            console.error('Service required for get action.');
            console.error('Usage: all-in-one-skills token get -s <service>');
            process.exit(1);
          }
          const result = await tm.getToken(service);
          if (!result.success) {
            console.error('Failed to get token:', result.error);
            process.exit(1);
          }
          if (result.token) {
            console.log('Token for ' + service + ': ' + result.token);
          } else {
            console.log('No token stored for service: ' + service);
          }
          break;
        }
        case 'delete': {
          if (!service) {
            console.error('Service required for delete action.');
            console.error('Usage: all-in-one-skills token delete -s <service>');
            process.exit(1);
          }
          const result = await tm.deleteToken(service);
          if (!result.success) {
            console.error('Failed to delete token:', result.error);
            process.exit(1);
          }
          console.log('Token deleted for service: ' + service);
          break;
        }
        case 'list': {
          const result = await tm.listTokens();
          if (!result.success) {
            console.error('Failed to list tokens:', result.error);
            process.exit(1);
          }
          if (result.tokens && result.tokens.length) {
            console.log('Stored services:');
            result.tokens.forEach(t => console.log('  - ' + t));
          } else {
            console.log('No tokens stored.');
          }
          break;
        }
        default: {
          console.error('Unknown action: ' + action);
          console.error('Available actions: store, get, delete, list');
          process.exit(1);
        }
      }
    } catch (error) {
      console.error('Token command failed:', error.message);
      process.exit(1);
    }
  });

program.parse(process.argv);





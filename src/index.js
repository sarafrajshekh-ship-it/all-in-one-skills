#!/usr/bin/env node
const { Command } = require('commander');
const fs = require('fs');
const path = require('path');

const program = new Command();

program
  .name('all-in-one-skills')
  .description('All-in-One Skills CLI for app development')
  .version('2.0.0');

// Skills command - display skills documentation
program
  .command('skills')
  .description('Display skills documentation')
  .action(() => {
    const skillsPath = path.join(__dirname, '../docs/e6b71f40-e15d-4303-8880-2a29a3214e44-ALL_IN_ONE_SKILLS.md');
    try {
      const skillsContent = fs.readFileSync(skillsPath, 'utf8');
      console.log(skillsContent);
    } catch (error) {
      console.error('Error reading skills file:', error.message);
    }
  });

// Guides command - list available guides
program
  .command('guides')
  .description('Display development guides')
  .action(() => {
    const guidesPath = path.join(__dirname, '../docs');
    const files = fs.readdirSync(guidesPath);
    console.log('Available guides:');
    files.filter(file => file.endsWith('.md')).forEach(file => {
      const name = file.replace('.md', '');
      console.log('- ' + name);
    });
  });

// Build command - build project using guides
program
  .command('build')
  .description('Build project using guides')
  .action(() => {
    console.log('Build process using All-in-One Skills guides...');
    console.log('Use the skills and guides documentation to implement your application.');
  });

program.parse(process.argv);

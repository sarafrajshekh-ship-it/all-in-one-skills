#!/usr/bin/env node
/**
 * task-divider.js
 *
 * Task divider for the All-in-One Skills AI agent layer.
 *
 * Takes a parsed idea (from parser.parseIdea) and divides it into discrete
 * agent tasks across the standard pipeline: research, design, code, test, deploy.
 *
 * Each task has the shape:
 *   { id, agent, type, description, dependencies, status }
 *
 * Exports:
 *   - divideTasks(parsedIdea) -> task[]
 *
 * Uses CommonJS (require/module.exports).
 */

'use strict';

/**
 * Task counter used to generate unique, stable IDs across calls within a
 * single process. Reset via resetTaskCounter() if deterministic IDs are needed
 * (e.g. in tests).
 *
 * @type {number}
 */
let taskCounter = 0;

/**
 * Resets the internal task ID counter. Primarily useful for testing.
 */
function resetTaskCounter() {
  taskCounter = 0;
}

/**
 * Generates the next unique task ID.
 *
 * @returns {string}
 */
function nextTaskId() {
  taskCounter += 1;
  return `task-${String(taskCounter).padStart(3, '0')}`;
}

// ---------------------------------------------------------------------------
// Task templates per pipeline stage.
// ---------------------------------------------------------------------------

/**
 * Builds the research task based on the parsed idea.
 *
 * @param {Object} parsedIdea
 * @returns {Object}
 */
function buildResearchTask(parsedIdea) {
  const { projectType, platform, complexity, features, techStack } = parsedIdea;

  const techNote =
    techStack && techStack.length > 0
      ? ` The user mentioned tech preferences: ${techStack.join(', ')}.`
      : '';

  const featureNote =
    features && features.length > 0
      ? ` Key features to investigate: ${features.join(', ')}.`
      : '';

  const description = `Research ${projectType} project targeting ${platform} (complexity: ${complexity}).${techNote}${featureNote} Identify market competitors, required APIs, third-party services, and technical constraints. Produce a research brief with recommendations.`;

  return {
    id: nextTaskId(),
    agent: 'researcher',
    type: 'research',
    description,
    dependencies: [],
    status: 'pending',
  };
}

/**
 * Builds the design task based on the parsed idea and the research task ID.
 *
 * @param {Object} parsedIdea
 * @param {string} researchTaskId
 * @returns {Object}
 */
function buildDesignTask(parsedIdea, researchTaskId) {
  const { projectType, platform, complexity, features, targetAudience, monetization } = parsedIdea;

  const audienceNote =
    targetAudience && targetAudience.length > 0
      ? ` Target audience: ${targetAudience.join(', ')}.`
      : '';

  const monetizationNote =
    monetization && monetization.length > 0
      ? ` Monetization: ${monetization.join(', ')}.`
      : '';

  const description = `Design the ${projectType} architecture and UI/UX for ${platform} (complexity: ${complexity}).${audienceNote}${monetizationNote} Define system architecture, component structure, data models, navigation flow, and UI wireframes. Incorporate findings from the research task. Produce a design specification.`;

  return {
    id: nextTaskId(),
    agent: 'designer',
    type: 'design',
    description,
    dependencies: [researchTaskId],
    status: 'pending',
  };
}

/**
 * Builds the code task based on the parsed idea and the design task ID.
 *
 * @param {Object} parsedIdea
 * @param {string} designTaskId
 * @returns {Object}
 */
function buildCodeTask(parsedIdea, designTaskId) {
  const { projectType, platform, complexity, features, techStack } = parsedIdea;

  const techNote =
    techStack && techStack.length > 0
      ? ` Use preferred tech stack: ${techStack.join(', ')}.`
      : '';

  const featureNote =
    features && features.length > 0
      ? ` Implement features: ${features.join(', ')}.`
      : '';

  const description = `Code the ${projectType} application for ${platform} (complexity: ${complexity}).${techNote}${featureNote} Follow the design specification. Implement project structure, core modules, feature implementations, and integration points. Produce working source code.`;

  return {
    id: nextTaskId(),
    agent: 'coder',
    type: 'code',
    description,
    dependencies: [designTaskId],
    status: 'pending',
  };
}

/**
 * Builds the test task based on the parsed idea and the code task ID.
 *
 * @param {Object} parsedIdea
 * @param {string} codeTaskId
 * @returns {Object}
 */
function buildTestTask(parsedIdea, codeTaskId) {
  const { projectType, platform, complexity } = parsedIdea;

  const description = `Test the ${projectType} application for ${platform} (complexity: ${complexity}). Review the code from the coding task. Write and run unit tests, integration tests, and end-to-end tests. Verify all features work correctly and meet quality standards. Produce a test report.`;

  return {
    id: nextTaskId(),
    agent: 'tester',
    type: 'test',
    description,
    dependencies: [codeTaskId],
    status: 'pending',
  };
}

/**
 * Builds the deploy task based on the parsed idea and the test task ID.
 *
 * @param {Object} parsedIdea
 * @param {string} testTaskId
 * @returns {Object}
 */
function buildDeployTask(parsedIdea, testTaskId) {
  const { projectType, platform } = parsedIdea;

  const description = `Deploy the ${projectType} application to ${platform}. Use results from the testing task. Configure deployment environment, CI/CD pipeline, hosting, domain, and monitoring. Perform the production release and verify the live application.`;

  return {
    id: nextTaskId(),
    agent: 'deployer',
    type: 'deploy',
    description,
    dependencies: [testTaskId],
    status: 'pending',
  };
}

// ---------------------------------------------------------------------------
// Public API.
// ---------------------------------------------------------------------------

/**
 * Divides a parsed idea into a pipeline of agent tasks.
 *
 * The pipeline order is: research -> design -> code -> test -> deploy.
 * Each task depends on the previous one, forming a linear chain.
 *
 * @param {Object} parsedIdea - Output from parser.parseIdea(). Expected shape:
 *   { projectType, platform, features, techStack, complexity, targetAudience, monetization, rawInput }
 * @returns {Object[]} Array of task objects:
 *   { id, agent, type, description, dependencies, status }
 * @throws {TypeError} If parsedIdea is not an object or is missing required fields.
 */
function divideTasks(parsedIdea) {
  if (parsedIdea === null || typeof parsedIdea !== 'object') {
    throw new TypeError('task-divider.divideTasks: "parsedIdea" must be an object.');
  }

  const requiredFields = ['projectType', 'platform'];
  for (const field of requiredFields) {
    if (!(field in parsedIdea)) {
      throw new TypeError(
        `task-divider.divideTasks: "parsedIdea" is missing required field "${field}".`
      );
    }
  }

  // Reset counter so each call starts at task-001 for deterministic output.
  resetTaskCounter();

  // Build tasks in pipeline order, wiring dependencies.
  const researchTask = buildResearchTask(parsedIdea);
  const designTask = buildDesignTask(parsedIdea, researchTask.id);
  const codeTask = buildCodeTask(parsedIdea, designTask.id);
  const testTask = buildTestTask(parsedIdea, codeTask.id);
  const deployTask = buildDeployTask(parsedIdea, testTask.id);

  return [researchTask, designTask, codeTask, testTask, deployTask];
}

module.exports = { divideTasks, resetTaskCounter };

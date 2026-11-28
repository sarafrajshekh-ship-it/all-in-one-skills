#!/usr/bin/env node
/**
 * agent-base.js
 *
 * Base agent class providing a common interface for all agents in the
 * All-in-One Skills AI agent layer.
 *
 * Every agent extends this class and implements its own `execute(task)`
 * logic. The base class standardizes:
 *   - agent identity (name + type)
 *   - a consistent execute() return shape: { success, data, error }
 *   - a log() utility for structured step logging
 *
 * Uses CommonJS (require/module.exports).
 */

'use strict';

/**
 * BaseAgent - abstract base class for all AI agents.
 *
 * @class BaseAgent
 */
class BaseAgent {
  /**
   * Constructs a new BaseAgent instance.
   *
   * @param {string} name - Human-readable name for this agent (e.g. "ParserAgent").
   * @param {string} type - Category/type of agent (e.g. "parser", "researcher", "coder").
   * @throws {TypeError} If name or type is not a non-empty string.
   */
  constructor(name, type) {
    if (typeof name !== 'string' || name.trim().length === 0) {
      throw new TypeError('BaseAgent: "name" must be a non-empty string.');
    }
    if (typeof type !== 'string' || type.trim().length === 0) {
      throw new TypeError('BaseAgent: "type" must be a non-empty string.');
    }

    /** @type {string} */
    this.name = name.trim();

    /** @type {string} */
    this.type = type.trim();

    /** @type {Array<{timestamp: string, message: string}>} */
    this.logs = [];
  }

  /**
   * Executes a task. Subclasses MUST override this method.
   *
   * @param {*} task - The task to execute (shape depends on the concrete agent).
   * @returns {Promise<{success: boolean, data?: *, error?: string}>}
   *   Resolves with an object containing:
   *     - success {boolean}: whether the task completed successfully
   *     - data {*}: result data when success is true
   *     - error {string}: error message when success is false
   * @throws {Error} If called on the base class without being overridden.
   */
  async execute(task) {
    return {
      success: false,
      data: null,
      error: `Agent "${this.name}" (${this.type}) does not implement execute().`,
    };
  }

  /**
   * Logs a message with a timestamp. Logs are stored in-memory and can be
   * retrieved via getLogs().
   *
   * @param {string} message - The message to log.
   */
  log(message) {
    if (typeof message !== 'string') {
      message = String(message);
    }

    const entry = {
      timestamp: new Date().toISOString(),
      agent: this.name,
      type: this.type,
      message,
    };

    this.logs.push(entry);

    // Also emit to stdout so operators can observe progress in real time.
    // eslint-disable-next-line no-console
    console.log(`[${entry.timestamp}] [${this.name}] ${message}`);
  }

  /**
   * Returns all log entries recorded for this agent instance.
   *
   * @returns {Array<{timestamp: string, agent: string, type: string, message: string}>}
   */
  getLogs() {
    return this.logs.slice();
  }

  /**
   * Clears all log entries for this agent instance.
   */
  clearLogs() {
    this.logs = [];
  }
}

module.exports = BaseAgent;

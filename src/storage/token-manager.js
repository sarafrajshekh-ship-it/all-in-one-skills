/**
 * Token Manager Module
 * Securely stores and manages API tokens, credentials, and secrets using AES-256 encryption
 * Tokens are encrypted at rest and stored in ~/.all-in-one-skills/tokens.json
 */

const fs = require('fs');
const path = require('path');
const os = require('os');
const crypto = require('crypto');

/**
 * TokenManager class for secure token storage and retrieval
 * Uses AES-256-GCM for authenticated encryption
 */
class TokenManager {
  constructor(options = {}) {
    this.configDir = options.configDir || path.join(os.homedir(), '.all-in-one-skills');
    this.tokensFile = path.join(this.configDir, 'tokens.json');
    this.masterKey = null;
    this.keyDerived = false;

    // Ensure config directory exists
    this._ensureConfigDir();
  }

  /**
   * Ensure configuration directory exists
   * @private
   */
  _ensureConfigDir() {
    if (!fs.existsSync(this.configDir)) {
      fs.mkdirSync(this.configDir, { recursive: true, mode: 0o700 });
    }
  }

  /**
   * Derive encryption key from master password or generate system key
   * @param {string} [password] - Optional master password
   * @returns {Buffer} 32-byte encryption key
   * @private
   */
  _deriveKey(password) {
    if (this.keyDerived && this.masterKey) {
      return this.masterKey;
    }

    if (password) {
      // Use PBKDF2 with 100,000 iterations for password-based key derivation
      const salt = crypto.createHash('sha256').update('all-in-one-skills-salt').digest();
      this.masterKey = crypto.pbkdf2Sync(password, salt, 100000, 32, 'sha256');
    } else {
      // Use system-generated key stored in a secure location
      const keyFile = path.join(this.configDir, '.key');
      let keyMaterial;

      if (fs.existsSync(keyFile)) {
        keyMaterial = fs.readFileSync(keyFile);
      } else {
        // Generate new random key material
        keyMaterial = crypto.randomBytes(64);
        fs.writeFileSync(keyFile, keyMaterial, { mode: 0o600 });
      }

      // Derive key from key material
      this.masterKey = crypto.createHash('sha256').update(keyMaterial).digest();
    }

    this.keyDerived = true;
    return this.masterKey;
  }

  /**
   * Encrypt data using AES-256-GCM
   * @param {string} plaintext - Data to encrypt
   * @param {string} [password] - Optional master password
   * @returns {Object} Encrypted data with iv, authTag, and ciphertext
   * @private
   */
  _encrypt(plaintext, password) {
    const key = this._deriveKey(password);
    const iv = crypto.randomBytes(12); // 96-bit IV for GCM
    const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);

    const ciphertext = Buffer.concat([
      cipher.update(plaintext, 'utf8'),
      cipher.final()
    ]);

    const authTag = cipher.getAuthTag();

    return {
      iv: iv.toString('base64'),
      authTag: authTag.toString('base64'),
      ciphertext: ciphertext.toString('base64'),
      algorithm: 'aes-256-gcm'
    };
  }

  /**
   * Decrypt data using AES-256-GCM
   * @param {Object} encryptedData - Encrypted data object
   * @param {string} [password] - Optional master password
   * @returns {string} Decrypted plaintext
   * @private
   */
  _decrypt(encryptedData, password) {
    const key = this._deriveKey(password);
    const iv = Buffer.from(encryptedData.iv, 'base64');
    const authTag = Buffer.from(encryptedData.authTag, 'base64');
    const ciphertext = Buffer.from(encryptedData.ciphertext, 'base64');

    const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
    decipher.setAuthTag(authTag);

    const plaintext = Buffer.concat([
      decipher.update(ciphertext),
      decipher.final()
    ]);

    return plaintext.toString('utf8');
  }

  /**
   * Load tokens from encrypted file
   * @param {string} [password] - Optional master password
   * @returns {Object} Decrypted tokens object
   * @private
   */
  _loadTokens(password) {
    if (!fs.existsSync(this.tokensFile)) {
      return {};
    }

    try {
      const encryptedData = JSON.parse(fs.readFileSync(this.tokensFile, 'utf8'));
      const decrypted = this._decrypt(encryptedData, password);
      return JSON.parse(decrypted);
    } catch (error) {
      // If decryption fails, return empty object (wrong password or corrupted file)
      throw new Error('Failed to decrypt tokens. Invalid password or corrupted data.');
    }
  }

  /**
   * Save tokens to encrypted file
   * @param {Object} tokens - Tokens object to save
   * @param {string} [password] - Optional master password
   * @private
   */
  _saveTokens(tokens, password) {
    const plaintext = JSON.stringify(tokens, null, 2);
    const encryptedData = this._encrypt(plaintext, password);
    fs.writeFileSync(this.tokensFile, JSON.stringify(encryptedData, null, 2), { mode: 0o600 });
  }

  /**
   * Store a token for a service
   * @param {string} service - Service name (e.g., 'github', 'vercel', 'aws')
   * @param {string} token - Token value to store
   * @param {Object} options - Storage options
   * @param {string} [options.password] - Master password for encryption
   * @param {Object} [options.metadata] - Additional metadata (scopes, expiry, etc.)
   * @returns {Promise<Object>} Result with success status
   */
  async storeToken(service, token, options = {}) {
    const { password, metadata = {} } = options;

    if (!service || typeof service !== 'string') {
      return { success: false, error: 'Service name is required' };
    }

    if (!token || typeof token !== 'string') {
      return { success: false, error: 'Token value is required' };
    }

    try {
      const tokens = this._loadTokens(password);
      tokens[service] = {
        token,
        metadata,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      this._saveTokens(tokens, password);

      return { success: true, service };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Retrieve a token for a service
   * @param {string} service - Service name
   * @param {Object} options - Retrieval options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<Object>} Result with token or error
   */
  async getToken(service, options = {}) {
    const { password } = options;

    if (!service || typeof service !== 'string') {
      return { success: false, error: 'Service name is required' };
    }

    try {
      const tokens = this._loadTokens(password);

      if (!tokens[service]) {
        return { success: false, error: `Token not found for service: ${service}` };
      }

      return {
        success: true,
        token: tokens[service].token,
        metadata: tokens[service].metadata,
        createdAt: tokens[service].createdAt,
        updatedAt: tokens[service].updatedAt
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Delete a token for a service
   * @param {string} service - Service name
   * @param {Object} options - Deletion options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<Object>} Result with success status
   */
  async deleteToken(service, options = {}) {
    const { password } = options;

    if (!service || typeof service !== 'string') {
      return { success: false, error: 'Service name is required' };
    }

    try {
      const tokens = this._loadTokens(password);

      if (!tokens[service]) {
        return { success: false, error: `Token not found for service: ${service}` };
      }

      delete tokens[service];
      this._saveTokens(tokens, password);

      return { success: true, service };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * List all stored services (without tokens)
   * @param {Object} options - Listing options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<Object>} Result with list of services
   */
  async listTokens(options = {}) {
    const { password } = options;

    try {
      const tokens = this._loadTokens(password);
      const services = Object.keys(tokens).map(service => ({
        service,
        metadata: tokens[service].metadata,
        createdAt: tokens[service].createdAt,
        updatedAt: tokens[service].updatedAt
      }));

      return { success: true, services };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get environment variable with fallback to stored token
   * @param {string} name - Environment variable name
   * @param {Object} options - Options
   * @param {string} [options.service] - Service name to fallback to (defaults to name)
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<string|undefined>} Environment variable value or token
   */
  async getEnvVar(name, options = {}) {
    const { service = name, password } = options;

    // First check environment variable
    const envValue = process.env[name];
    if (envValue !== undefined) {
      return envValue;
    }

    // Fallback to stored token
    const result = await this.getToken(service, { password });
    if (result.success) {
      return result.token;
    }

    return undefined;
  }

  /**
   * Set environment variable for current process
   * @param {string} name - Environment variable name
   * @param {string} value - Value to set
   * @returns {void}
   */
  setEnvVar(name, value) {
    if (!name || typeof name !== 'string') {
      throw new Error('Environment variable name is required');
    }
    process.env[name] = value;
  }

  /**
   * Store multiple tokens at once
   * @param {Object} tokens - Object mapping service names to tokens
   * @param {Object} options - Storage options
   * @param {string} [options.password] - Master password for encryption
   * @returns {Promise<Object>} Result with success status
   */
  async storeTokens(tokens, options = {}) {
    const { password, metadata = {} } = options;

    if (!tokens || typeof tokens !== 'object') {
      return { success: false, error: 'Tokens object is required' };
    }

    try {
      const storedTokens = this._loadTokens(password);
      const now = new Date().toISOString();

      for (const [service, token] of Object.entries(tokens)) {
        if (typeof token === 'string') {
          storedTokens[service] = {
            token,
            metadata: metadata[service] || {},
            createdAt: now,
            updatedAt: now
          };
        } else if (token && typeof token === 'object' && token.token) {
          storedTokens[service] = {
            token: token.token,
            metadata: { ...metadata[service], ...token.metadata },
            createdAt: token.createdAt || now,
            updatedAt: now
          };
        }
      }

      this._saveTokens(storedTokens, password);
      return { success: true, count: Object.keys(tokens).length };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Check if a token exists for a service
   * @param {string} service - Service name
   * @param {Object} options - Options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<boolean>} Whether token exists
   */
  async hasToken(service, options = {}) {
    const { password } = options;

    try {
      const tokens = this._loadTokens(password);
      return !!tokens[service];
    } catch {
      return false;
    }
  }

  /**
   * Update token metadata without changing the token
   * @param {string} service - Service name
   * @param {Object} metadata - New metadata to merge
   * @param {Object} options - Options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<Object>} Result with success status
   */
  async updateMetadata(service, metadata, options = {}) {
    const { password } = options;

    if (!service || typeof service !== 'string') {
      return { success: false, error: 'Service name is required' };
    }

    try {
      const tokens = this._loadTokens(password);

      if (!tokens[service]) {
        return { success: false, error: `Token not found for service: ${service}` };
      }

      tokens[service].metadata = { ...tokens[service].metadata, ...metadata };
      tokens[service].updatedAt = new Date().toISOString();
      this._saveTokens(tokens, password);

      return { success: true, service };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Rotate master password (re-encrypt all tokens with new password)
   * @param {string} oldPassword - Current master password
   * @param {string} newPassword - New master password
   * @returns {Promise<Object>} Result with success status
   */
  async rotatePassword(oldPassword, newPassword) {
    try {
      // Load with old password
      const tokens = this._loadTokens(oldPassword);

      // Save with new password
      this._saveTokens(tokens, newPassword);

      // Reset derived key to force re-derivation
      this.masterKey = null;
      this.keyDerived = false;

      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Export tokens (encrypted) for backup
   * @param {string} [password] - Master password
   * @returns {Promise<Object>} Encrypted backup data
   */
  async exportTokens(password) {
    try {
      const tokens = this._loadTokens(password);
      const plaintext = JSON.stringify(tokens, null, 2);
      const encryptedData = this._encrypt(plaintext, password);

      return {
        success: true,
        data: encryptedData,
        exportedAt: new Date().toISOString()
      };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Import tokens from backup
   * @param {Object} backupData - Backup data from exportTokens
   * @param {string} [password] - Master password
   * @returns {Promise<Object>} Result with success status
   */
  async importTokens(backupData, password) {
    try {
      if (!backupData || !backupData.data) {
        return { success: false, error: 'Invalid backup data' };
      }

      const decrypted = this._decrypt(backupData.data, password);
      const tokens = JSON.parse(decrypted);
      this._saveTokens(tokens, password);

      return { success: true, count: Object.keys(tokens).length };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Clear all tokens
   * @param {Object} options - Options
   * @param {string} [options.password] - Master password for decryption
   * @returns {Promise<Object>} Result with success status
   */
  async clearAll(options = {}) {
    const { password } = options;

    try {
      this._saveTokens({}, password);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  }

  /**
   * Get the path to the tokens file
   * @returns {string} Tokens file path
   */
  getTokensFilePath() {
    return this.tokensFile;
  }

  /**
   * Get the path to the config directory
   * @returns {string} Config directory path
   */
  getConfigDir() {
    return this.configDir;
  }
}

module.exports = { TokenManager };
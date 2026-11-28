# Contributing Guidelines

## Security Practices

1. **Secret Management**: Use GitHub Secrets for sensitive data. Configure in your repository settings.

2. **Code Reviews**: All pull requests must include security reviews. Focus on:
   - Input validation
   - Secure storage practices
   - Proper error handling

3. **Dependency Checks**: Run 
pm audit regularly and fix vulnerabilities.

4. **Input Validation**: Sanitize all user inputs and validate all external data sources.

5. **Access Control**: Restrict repository access to necessary personnel and use two-factor authentication.

6. **Dependency Security**: Regularly update dependencies and monitor for security vulnerabilities.

## Pull Request Process

1. Fork the repository
2. Create a feature branch
3. Submit a pull request
4. Request code review from security team
5. Address any security concerns
6. Merge with proper approval

## Security Testing

- Run automated security scans before merging
- Test with common attack patterns
- Validate input sanitization
- Check for potential vulnerabilities in generated code

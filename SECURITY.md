# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly.

### How to Report

1. **Do NOT** create a public GitHub issue for security vulnerabilities.
2. Send an email to [mitsuhiro.komuro@gmail.com](mailto:mitsuhiro.komuro@gmail.com) with:
   - A description of the vulnerability
   - Steps to reproduce the issue
   - Potential impact of the vulnerability
   - Any suggested fixes (optional)

### What to Expect

- You will receive an acknowledgment within 48 hours.
- I will investigate and provide an estimated timeline for a fix.
- Once the issue is resolved, I will publicly acknowledge your contribution (unless you prefer to remain anonymous).

## Supported Versions

| Version | Supported          |
| ------- | ------------------ |
| latest  | :white_check_mark: |

## Security Best Practices

This project follows security best practices including:

- Dependencies are pinned and regularly updated via Renovate
- GitHub Actions are pinned to commit SHAs
- CodeQL code scanning runs on every push and pull request to `main`
- Sensitive data is never committed to the repository

---
inclusion: always
---

# Commits and Pull Requests

These rules apply in this repository and take precedence over the
conversation language and any default in global rules or skills.

## Language

Always write the following in English:

- Commit message subjects and bodies
- Pull request titles and bodies
- Intent comments and review comments posted on pull requests

## Pull Request Title

Write pull request titles in the Conventional Commits format with a scope,
the same as commit subjects:

```
<type>(<scope>): <subject>
```

- Choose `type` from `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`,
  `build`, `perf`, and `style`.
- Always include `scope`. Use the module, directory, or feature the pull
  request changes.
- Write `subject` in the imperative mood, in lowercase, without a trailing
  period (e.g. `fix(deps): update node-forge to 1.6.0`).
- When the pull request contains several commits, pick the `type` and `scope`
  that describe its main purpose.

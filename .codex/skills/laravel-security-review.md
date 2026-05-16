# Laravel Security Review Skill

Use this skill for Laravel-style PHP code.

## Review Focus

- Mass assignment through broad request input.
- SQL injection through string-built queries.
- Authentication and authorization checks.
- Sensitive logging.
- Input validation and normalization.
- Explicit allowlists for writeable fields.

## Safe Patterns

- Validate request input before use.
- Use explicit allowed fields.
- Use query builder or parameterized queries.
- Avoid logging secrets, tokens, passwords, or full request payloads.
- Return minimal error details.

## Output

Include affected file, vulnerable pattern, risk, exploit scenario, and recommended fix.


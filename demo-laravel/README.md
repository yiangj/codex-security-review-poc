# Demo Laravel Security Review

This folder contains Laravel-style PHP examples for Codex security review.

`UserController.php` is intentionally vulnerable and must not be used in production.

`SecureUserController.php` shows safer patterns:

- Validated input
- Explicit allowed fields
- Parameterized query style
- Safe logging without sensitive values


# Demo Next.js And Payload Security Review

This folder contains simplified Next.js-style API route examples for Codex security review.

`vulnerable-api-route.js` intentionally demonstrates insecure patterns:

- Trusting `userId` from the query string
- Missing authorization checks
- Possible IDOR
- Unsafe secret logging

`secure-api-route.js` shows safer review patterns with fake authentication and ownership checks suitable for a public POC.


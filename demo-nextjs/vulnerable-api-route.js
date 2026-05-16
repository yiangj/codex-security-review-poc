// INTENTIONALLY VULNERABLE FOR POC ONLY
// Simplified Next.js-style API handler for security review demonstration.

const demoUsers = {
  "1001": { id: "1001", email: "demo-user-1001@example.invalid", plan: "starter" },
  "1002": { id: "1002", email: "demo-user-1002@example.invalid", plan: "admin" },
};

export default async function handler(req, res) {
  // INTENTIONALLY VULNERABLE FOR POC ONLY: userId is trusted from the query string.
  const { userId } = req.query;

  // INTENTIONALLY VULNERABLE FOR POC ONLY: no authentication or ownership check.
  const record = demoUsers[userId];

  // INTENTIONALLY VULNERABLE FOR POC ONLY: logging authorization header can expose secrets.
  console.log("debug auth header", req.headers.authorization);

  if (!record) {
    return res.status(404).json({ error: "not_found" });
  }

  // INTENTIONALLY VULNERABLE FOR POC ONLY: possible IDOR exposes another user's record.
  return res.status(200).json(record);
}


// Simplified safe Next.js-style API handler for security review demonstration.

const demoUsers = {
  "1001": { id: "1001", email: "demo-user-1001@example.invalid", plan: "starter" },
  "1002": { id: "1002", email: "demo-user-1002@example.invalid", plan: "admin" },
};

function getAuthenticatedUser(req) {
  const sessionUserId = req.headers["x-demo-user-id"];

  if (sessionUserId !== "1001" && sessionUserId !== "1002") {
    return null;
  }

  return { id: sessionUserId };
}

function canReadUserRecord(authenticatedUser, requestedUserId) {
  return authenticatedUser.id === requestedUserId;
}

export default async function handler(req, res) {
  const authenticatedUser = getAuthenticatedUser(req);

  if (!authenticatedUser) {
    return res.status(401).json({ error: "unauthorized" });
  }

  const requestedUserId = String(req.query.userId || "");

  if (!canReadUserRecord(authenticatedUser, requestedUserId)) {
    console.warn("Denied user profile access", {
      actor_id: authenticatedUser.id,
      requested_user_id: requestedUserId,
    });

    return res.status(403).json({ error: "forbidden" });
  }

  const record = demoUsers[requestedUserId];

  if (!record) {
    return res.status(404).json({ error: "not_found" });
  }

  return res.status(200).json({
    id: record.id,
    email: record.email,
    plan: record.plan,
  });
}


const { getDB } = require("../config/db");

async function logAudit({
  actorId,
  actorRole,
  action,
  entityType,
  entityId,
  metadata = {}
}) {
  const db = getDB(); // ✅ shared DB instance

  await db.collection("audit_logs").insertOne({
    actorId,
    actorRole,
    action,
    entityType,
    entityId,
    metadata,
    timestamp: new Date()
  });
}

module.exports = { logAudit };

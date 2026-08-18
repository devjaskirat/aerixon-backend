const { getDB } = require("../config/db");

async function getAuditLogs(req, res) {
  const db = getDB(); // ✅ shared DB instance

  const logs = await db
    .collection("audit_logs")
    .find({})
    .sort({ timestamp: -1 })
    .limit(100)
    .toArray();

  res.json({
    status: 1,
    data: logs
  });
}

module.exports = { getAuditLogs };

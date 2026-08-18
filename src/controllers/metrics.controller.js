const { getSystemMetrics } = require("../services/metrics.service");

async function getMetrics(req, res) {
  const metrics = await getSystemMetrics();

  res.json({
    status: 1,
    data: metrics
  });
}

module.exports = { getMetrics };

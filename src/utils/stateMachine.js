const emergencyTransitions = {
  PENDING: ["ASSIGNED", "CANCELLED"],
  ASSIGNED: ["RESOLVED", "CANCELLED"],
  RESOLVED: [],
  CANCELLED: []
};

const ambulanceTransitions = {
  FREE: ["BUSY"],
  BUSY: ["FREE"]
};

function canTransition(current, next, type) {
  const rules =
    type === "EMERGENCY"
      ? emergencyTransitions
      : ambulanceTransitions;

  return rules[current]?.includes(next);
}

module.exports = { canTransition };

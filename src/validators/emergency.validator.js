function validateEmergency(body) {
  const { type, severity, location } = body;

  if (!type || !severity || !location) {
    return "type, severity and location are required";
  }

  if (severity < 1 || severity > 5) {
    return "severity must be between 1 and 5";
  }

  if (
    !location.type ||
    location.type !== "Point" ||
    !Array.isArray(location.coordinates) ||
    location.coordinates.length !== 2
  ) {
    return "location must be GeoJSON Point [lng, lat]";
  }

  return null;
}

module.exports = { validateEmergency };

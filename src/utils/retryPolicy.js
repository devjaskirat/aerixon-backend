const MAX_RETRIES = 5;

// retry delays in minutes
const RETRY_BACKOFF = [1, 2, 5, 10, 30];

function getNextRetryDelay(retryCount) {
  return RETRY_BACKOFF[retryCount] || null;
}

module.exports = {
  MAX_RETRIES,
  getNextRetryDelay
};

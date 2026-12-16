
const hasClash = require("./clash");

/**
 * Finds every unique pair of sessions that clash.
 *
 * @param {Array} sessions - List of sessions to check.
 * @returns {Array} List of pairs [sessionA, sessionB].
 */
function findClashes(sessions) {
  const clashes = [];

  // Start from the first session.
  for (let i = 0; i < sessions.length; i++) {
    // Only compare with sessions after the current one.
    // This prevents duplicate pairs (A-B and B-A).
    for (let j = i + 1; j < sessions.length; j++) {
      const a = sessions[i];
      const b = sessions[j];

      // Add the pair if the two sessions clash.
      if (hasClash(a, b)) {
        clashes.push([a, b]);
      }
    }
  }

  return clashes;
}

module.exports = findClashes;

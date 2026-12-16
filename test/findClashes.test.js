
const test = require("node:test");
const assert = require("node:assert/strict");

const findClashes = require("../src/findClashes");

test("No sessions returns an empty list", () => {
  assert.deepEqual(findClashes([]), []);
});

test("Two overlapping sessions in the same room produce exactly one pair", () => {
  const sessions = [
    { id: "A", room: "R101", start: "09:00", end: "10:30" },
    { id: "B", room: "R101", start: "10:00", end: "11:00" }
  ];

  const result = findClashes(sessions);

  assert.equal(result.length, 1);
  assert.deepEqual(result, [[sessions[0], sessions[1]]]);
});

test("Back-to-back sessions do not clash", () => {
  const sessions = [
    { id: "A", room: "R101", start: "09:00", end: "10:00" },
    { id: "B", room: "R101", start: "10:00", end: "11:00" }
  ];

  assert.deepEqual(findClashes(sessions), []);
});

test("Each clashing pair appears only once (A-B, not B-A)", () => {
  const sessions = [
    { id: "A", room: "R101", start: "09:00", end: "10:30" },
    { id: "B", room: "R101", start: "10:00", end: "11:00" }
  ];

  const result = findClashes(sessions);

  assert.equal(result.length, 1);
  assert.equal(result[0][0].id, "A");
  assert.equal(result[0][1].id, "B");
});

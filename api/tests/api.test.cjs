const { test, before, after } = require("node:test");
const assert = require("node:assert/strict");
const { once } = require("node:events");
const { createApi, parsePort } = require("../dist/server.js");

const server = createApi();
let origin;

before(async () => {
  server.listen(0, "127.0.0.1");
  await once(server, "listening");
  origin = "http://127.0.0.1:" + server.address().port;
});

after(() => new Promise(resolve => server.close(resolve)));

test("GET /health returns the JSON liveness contract", async () => {
  const response = await fetch(origin + "/health");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^application\/json/);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("unknown routes return 404", async () => {
  const response = await fetch(origin + "/health/other");
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "Not found" });
});

test("POST /health advertises GET only", async () => {
  const response = await fetch(origin + "/health", { method: "POST" });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "GET");
  await response.text();
});

test("PORT defaults to 3000 and accepts configured ports", () => {
  assert.equal(parsePort(undefined), 3000);
  for (const port of [1, 4200, 65535]) assert.equal(parsePort(String(port)), port);
});

test("invalid PORT values fail before listening", () => {
  for (const value of ["", "0", "-1", "1.5", "3000abc", "65536"]) {
    assert.throws(() => parsePort(value), /PORT/);
  }
});

// Backend proxy tests using node:test + supertest.
import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";
import { createApp } from "./index.js";

function fakeFetch(payload, { ok = true, status = 200 } = {}) {
  return async () => ({ ok, status, json: async () => payload });
}

test("GET /health returns ok", async () => {
  const app = createApp({ fetchImpl: fakeFetch({}) });
  const res = await request(app).get("/health");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, { status: "ok" });
});

test("GET /api/geocode proxies upstream results", async () => {
  const payload = { results: [{ id: 1, name: "London" }] };
  const app = createApp({ fetchImpl: fakeFetch(payload) });
  const res = await request(app).get("/api/geocode?name=London");
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, payload);
});

test("GET /api/geocode requires name", async () => {
  const app = createApp({ fetchImpl: fakeFetch({}) });
  const res = await request(app).get("/api/geocode");
  assert.equal(res.status, 400);
  assert.match(res.body.error, /name/);
});

test("GET /api/geocode returns 502 on upstream error", async () => {
  const app = createApp({
    fetchImpl: fakeFetch({}, { ok: false, status: 500 }),
  });
  const res = await request(app).get("/api/geocode?name=London");
  assert.equal(res.status, 502);
});

test("GET /api/forecast proxies upstream forecast", async () => {
  const payload = { current: { temperature_2m: 12 }, daily: { time: [] } };
  const app = createApp({ fetchImpl: fakeFetch(payload) });
  const res = await request(app).get(
    "/api/forecast?latitude=51.5&longitude=-0.12",
  );
  assert.equal(res.status, 200);
  assert.deepEqual(res.body, payload);
});

test("GET /api/forecast requires coordinates", async () => {
  const app = createApp({ fetchImpl: fakeFetch({}) });
  const res = await request(app).get("/api/forecast?latitude=51.5");
  assert.equal(res.status, 400);
  assert.match(res.body.error, /longitude/);
});

test("GET /api/forecast returns 502 when upstream is unreachable", async () => {
  const app = createApp({
    fetchImpl: async () => {
      throw new Error("network down");
    },
  });
  const res = await request(app).get(
    "/api/forecast?latitude=51.5&longitude=-0.12",
  );
  assert.equal(res.status, 502);
});

const request = require("supertest");
const { test } = require("node:test");
const app = require("./app");

// Test 01 - Home page
test("Home page works", async () => {
    await request(app)
        .get("/")
        .expect(200)
        .expect("Welcome to AutoDeploy!");
});

// Test 02 - Health check
test("Health check works", async () => {
    await request(app)
        .get("/health")
        .expect(200)
        .expect({ status: "healthy" });
});
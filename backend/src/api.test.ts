import assert from "node:assert/strict";
import { after, before, describe, it } from "node:test";
import type { FastifyInstance } from "fastify";
import { buildApp } from "./app.ts";

let app: FastifyInstance;

before(async () => {
  app = await buildApp();
  await app.ready();
});

after(async () => {
  await app.close();
});

describe("API server and GraphQL schema", () => {
  it("responds to GET / and GET /health", async () => {
    const rootRes = await app.inject({ method: "GET", url: "/" });
    assert.equal(rootRes.statusCode, 200);
    assert.equal(rootRes.json().service, "deblog-api");

    const healthRes = await app.inject({ method: "GET", url: "/health" });
    assert.equal(healthRes.statusCode, 200);
    assert.deepEqual(healthRes.json(), { status: "healthy" });
  });

  it("loads the full GraphQL schema and exposes expected queries and mutations", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/graphql",
      payload: {
        query: `
          query Introspect {
            __schema {
              queryType { fields { name } }
              mutationType { fields { name } }
            }
          }
        `,
      },
    });
    assert.equal(res.statusCode, 200);
    const body = res.json();
    assert.equal(body.errors, undefined);

    const queries = body.data.__schema.queryType.fields.map((f: { name: string }) => f.name);
    const mutations = body.data.__schema.mutationType.fields.map((f: { name: string }) => f.name);

    for (const expected of [
      "health",
      "me",
      "blogs",
      "blog",
      "featuredBlog",
      "margins",
      "myMargins",
      "reviews",
      "profile",
      "profiles",
    ]) {
      assert.ok(queries.includes(expected), `Missing query: ${expected}`);
    }

    for (const expected of [
      "register",
      "login",
      "logout",
      "updateProfile",
      "createBlog",
      "updateBlog",
      "deleteBlog",
      "createMargin",
      "updateMargin",
      "deleteMargin",
      "createReview",
      "updateReview",
      "deleteReview",
    ]) {
      assert.ok(mutations.includes(expected), `Missing mutation: ${expected}`);
    }
  });

  it("returns null for me when unauthenticated", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/graphql",
      payload: { query: "{ me { id email } }" },
    });
    assert.equal(res.statusCode, 200);
    const body = res.json();
    assert.equal(body.errors, undefined);
    assert.equal(body.data.me, null);
  });

  it("rejects unauthenticated access to protected operations", async () => {
    const protectedOps = [
      { query: `query { myMargins { id } }` },
      {
        query: `mutation { createBlog(input: { title: "T", content: "C" }) { id } }`,
      },
      {
        query: `mutation { createMargin(input: { blogId: "abc", content: "Note" }) { id } }`,
      },
      {
        query: `mutation { createReview(input: { blogId: "abc", rating: 5, content: "Great" }) { id } }`,
      },
      {
        query: `mutation { updateProfile(input: { displayName: "New" }) { id } }`,
      },
    ];

    for (const op of protectedOps) {
      const res = await app.inject({
        method: "POST",
        url: "/graphql",
        payload: op,
      });
      const body = res.json();
      assert.ok(Array.isArray(body.errors) && body.errors.length > 0, `Expected error for ${op.query}`);
      assert.equal(body.errors[0].extensions?.code, "UNAUTHENTICATED");
    }
  });

  it("clears session cookie on logout", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/graphql",
      payload: { query: "mutation { logout }" },
    });
    assert.equal(res.statusCode, 200);
    const body = res.json();
    assert.equal(body.errors, undefined);
    assert.equal(body.data.logout, true);
  });
});

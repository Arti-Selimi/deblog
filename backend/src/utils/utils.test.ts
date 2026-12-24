import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { hashPassword, signToken, verifyPassword, verifyToken } from "./auth.ts";
import { createUniqueSlug, estimateReadingTimeMinutes, slugify } from "./slug.ts";

describe("auth utils", () => {
  it("hashes and verifies passwords with scrypt", () => {
    const hash = hashPassword("super-secret-password");
    assert.ok(hash.includes(":"));
    assert.equal(verifyPassword("super-secret-password", hash), true);
    assert.equal(verifyPassword("wrong-password", hash), false);
    assert.equal(verifyPassword("super-secret-password", "malformed"), false);
  });

  it("signs and verifies JWT tokens", () => {
    const token = signToken({ id: "user-123", email: "arti@deblog.app" });
    const payload = verifyToken(token);
    assert.ok(payload);
    assert.equal(payload.sub, "user-123");
    assert.equal(payload.email, "arti@deblog.app");
    assert.equal(verifyToken(`${token}tampered`), null);
    assert.equal(verifyToken("not-a-jwt"), null);
  });
});

describe("slug and reading time utils", () => {
  it("slugifies titles cleanly", () => {
    assert.equal(
      slugify("The Quiet Architecture of Attention!"),
      "the-quiet-architecture-of-attention",
    );
    assert.equal(slugify("Notes on 'Invisible Cities'"), "notes-on-invisible-cities");
    assert.equal(slugify("   "), "untitled");
  });

  it("creates unique slugs with suffix", () => {
    const a = createUniqueSlug("My Essay");
    const b = createUniqueSlug("My Essay");
    assert.ok(a.startsWith("my-essay-"));
    assert.notEqual(a, b);
  });

  it("estimates reading time with minimum of 1 minute", () => {
    assert.equal(estimateReadingTimeMinutes("short note"), 1);
    const words = Array.from({ length: 660 }, () => "word").join(" ");
    assert.equal(estimateReadingTimeMinutes(words), 3);
  });
});

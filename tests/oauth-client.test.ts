// The OAuth client ID metadata document (draft-ietf-oauth-client-id-metadata-document) that
// Cadence's MCP bridges sign in with, for servers that register clients only by such a URL.
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";

const PATH = "/oauth/cadence-mcp-bridge.json";
const doc = JSON.parse(readFileSync(resolve(process.cwd(), "public", PATH.slice(1)), "utf8"));

describe("Cadence MCP bridge client ID document", () => {
  it("names its own URL as the client ID", () => {
    expect(doc.client_id).toBe(`https://premp.in${PATH}`);
  });

  it("is a public native client with no secret", () => {
    expect(doc.token_endpoint_auth_method).toBe("none");
    expect(doc.application_type).toBe("native");
    expect(Object.keys(doc).some((key) => key.includes("secret"))).toBe(false);
  });

  // The authorization server matches a loopback redirect on any port, so the bridge's callback
  // port can change without editing this file.
  it("allows only the loopback callback, without a port", () => {
    expect(doc.redirect_uris).toEqual([
      "http://localhost/oauth/callback",
      "http://127.0.0.1/oauth/callback",
    ]);
  });

  it("asks for the code flow with refresh", () => {
    expect(doc.grant_types).toEqual(["authorization_code", "refresh_token"]);
    expect(doc.response_types).toEqual(["code"]);
  });
});

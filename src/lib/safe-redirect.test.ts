import { describe, expect, it } from "vitest";
import { getSafeRedirectPath } from "./safe-redirect";

describe("getSafeRedirectPath", () => {
    it("accepts internal paths", () => {
        expect(getSafeRedirectPath("/dashboard/messages?tab=direct")).toBe(
            "/dashboard/messages?tab=direct",
        );
    });

    it.each([
        null,
        undefined,
        "",
        "https://example.com",
        "//example.com",
        "/\\example.com",
        "/dashboard:8080",
        "/dashboard\u0001",
    ])("rejects unsafe path %s", (next) => {
        expect(getSafeRedirectPath(next)).toBe("/dashboard");
    });
});
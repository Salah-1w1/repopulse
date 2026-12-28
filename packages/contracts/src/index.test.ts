import { describe, expect, it } from "vitest";
import {
  parseProviderId,
  providerIdToBigInt,
  type ApiError,
  type ProviderRun,
} from "./index.js";
describe("transport contracts", () => {
  it("allows string provider ids and explicit latest attempt", () => {
    const run: ProviderRun = { id: "9007199254740993", latestAttemptNumber: 2 };
    expect(run.id).toBe("9007199254740993");
  });
  it("defines stable API error envelope", () => {
    const error: ApiError = {
      error: {
        code: "DATABASE_UNAVAILABLE",
        message: "Database readiness check failed",
      },
    };
    expect(error.error.code).toBe("DATABASE_UNAVAILABLE");
  });
  it("preserves provider ids above Number.MAX_SAFE_INTEGER", () => {
    const parsed = parseProviderId("9007199254740993");
    expect(parsed).toBe("9007199254740993");
    expect(providerIdToBigInt(parsed)).toBe(9007199254740993n);
    expect(parseProviderId("0")).toBe("0");
  });
  it("rejects JavaScript number inputs before BigInt conversion", () => {
    const roundedFromUnsafeDigits = Number("9007199254740993");
    expect(roundedFromUnsafeDigits).toBe(9007199254740992);
    for (const raw of [roundedFromUnsafeDigits, 9007199254740992, 123, 0]) {
      expect(() => parseProviderId(raw)).toThrow(TypeError);
      expect(() => providerIdToBigInt(raw)).toThrow(TypeError);
    }
  });
  it("rejects malformed and non-canonical decimal strings", () => {
    for (const raw of [
      "",
      "-1",
      "+1",
      "01",
      "00",
      "1e3",
      "1.0",
      " 1",
      "1 ",
      "0x10",
      "abc",
      "9007199254740993n",
    ]) {
      expect(() => parseProviderId(raw)).toThrow(TypeError);
    }
  });
});

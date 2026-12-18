import { expect, it } from "vitest";
import { dualHeader, setDualHeader } from "./dual-headers.js";

it("accepts either header form and emits both", () => {
  expect(dualHeader(new Headers({ "x-zeyluna-space-id": "a" }), "space-id")).toBe("a");
  expect(dualHeader(new Headers({ "x-rakazo-space-id": "b" }), "space-id")).toBe("b");
  const headers = new Headers();
  setDualHeader(headers, "space-id", "c");
  expect(headers.get("x-zeyluna-space-id")).toBe("c");
  expect(headers.get("x-rakazo-space-id")).toBe("c");
});

it("rejects conflicting header forms", () => {
  const headers = new Headers({ "x-zeyluna-space-id": "a", "x-rakazo-space-id": "b" });
  expect(() => dualHeader(headers, "space-id")).toThrow(/Conflicting/);
});

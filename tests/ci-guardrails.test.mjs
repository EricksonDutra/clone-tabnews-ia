import { expect, test, vi } from "vitest";

const unusedVariable = true;
vi.fn();

test("detecta um teste cujo expect não é executado", () => {
  [].forEach((value) => {
    expect(value).toBeDefined();
  });
});

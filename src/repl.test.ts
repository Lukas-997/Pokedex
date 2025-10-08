import { describe, test, expect } from "vitest";
import { cleanInput } from "./cleanInput.js";

describe.each([
  {
    input: "  hello  world  ",
    expected: ["hello", "world"],
  },
  {
    input: "Charmander Bulbasaur PIKACHU",
    expected: ["charmander", "bulbasaur", "pikachu"],
  },
  {
    input: "   ONE    two   THREE   ",
    expected: ["one", "two", "three"],
  },
  {
    input: "   spaced   ",
    expected: ["spaced"],
  },
  {
    input: "",
    expected: [""],
  },
])("cleanInput($input)", ({ input, expected }) => {
  test(`Expected: ${expected}`, () => {
    const actual = cleanInput(input);

    expect(actual).toHaveLength(expected.length);
    for (const i in expected) {
      expect(actual[i]).toBe(expected[i]);
    }
  });
});

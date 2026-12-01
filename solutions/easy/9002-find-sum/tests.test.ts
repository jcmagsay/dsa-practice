import { isDeepStrictEqual } from "node:util";
import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 9002,
  slug: "find-sum",
  title: "Find Sum",
  difficulty: "easy",
  url: "solutions/easy/9002-find-sum/README.md",
  argumentNames: ["numbers"],
  solve(numbers) {
    const original = [...numbers];
    const result = solve(numbers);
    if (!isDeepStrictEqual(numbers, original))
      throw new Error("The input array was modified.");
    return result;
  },
  tests: {
    obvious: [
      {
        name: "multiplies a matching pair separated by another entry",
        input: [[1000, 20, 1022, 5]],
        expected: 1022000,
      },
      {
        name: "uses two distinct entries with the same value",
        input: [[1011, 1011]],
        expected: 1022121,
      },
      {
        name: "rejects using a single entry twice",
        input: [[1011]],
        expected: null,
      },
      {
        name: "returns null when every pair falls below the target",
        input: [[1, 2, 3]],
        expected: null,
      },
      {
        name: "finds a pair when the larger value comes first",
        input: [[2017, 5]],
        expected: 10085,
      },
    ],
    edgeCases: [
      { name: "returns null for an empty array", input: [[]], expected: null },
      {
        name: "returns a product of zero for a valid pair",
        input: [[7, 2022, 0]],
        expected: 0,
      },
      {
        name: "finds a negative value paired with a value above the target",
        input: [[2032, 8, -10]],
        expected: -20320,
      },
      {
        name: "accepts either product when two different pairs match",
        input: [[1000, 1011, 1022, 1011]],
        expected: 1022000,
        expectedAlternatives: [1022121],
      },
      {
        name: "rejects two copies of a value whose double exceeds the target",
        input: [[1022, 1022]],
        expected: null,
      },
    ],
  },
};

DsaSolutions.register(solution);

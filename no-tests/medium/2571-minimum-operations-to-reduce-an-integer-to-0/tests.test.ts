import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2571,
  slug: "minimum-operations-to-reduce-an-integer-to-0",
  title: "Minimum Operations to Reduce an Integer to 0",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-operations-to-reduce-an-integer-to-0/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1296,
  slug: "divide-array-in-sets-of-k-consecutive-numbers",
  title: "Divide Array in Sets of K Consecutive Numbers",
  difficulty: "medium",
  url: "https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

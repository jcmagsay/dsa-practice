import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1819,
  slug: "number-of-different-subsequences-gcds",
  title: "Number of Different Subsequences GCDs",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-different-subsequences-gcds/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

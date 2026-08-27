import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 696,
  slug: "count-binary-substrings",
  title: "Count Binary Substrings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/count-binary-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

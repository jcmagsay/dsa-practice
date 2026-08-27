import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2215,
  slug: "find-the-difference-of-two-arrays",
  title: "Find the Difference of Two Arrays",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-difference-of-two-arrays/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

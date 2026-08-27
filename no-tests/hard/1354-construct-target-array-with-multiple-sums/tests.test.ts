import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1354,
  slug: "construct-target-array-with-multiple-sums",
  title: "Construct Target Array With Multiple Sums",
  difficulty: "hard",
  url: "https://leetcode.com/problems/construct-target-array-with-multiple-sums/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

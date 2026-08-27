import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 973,
  slug: "k-closest-points-to-origin",
  title: "K Closest Points to Origin",
  difficulty: "medium",
  url: "https://leetcode.com/problems/k-closest-points-to-origin/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

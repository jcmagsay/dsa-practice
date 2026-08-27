import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1522,
  slug: "diameter-of-n-ary-tree",
  title: "Diameter of N-Ary Tree",
  difficulty: "medium",
  url: "https://leetcode.com/problems/diameter-of-n-ary-tree/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

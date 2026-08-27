import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2249,
  slug: "count-lattice-points-inside-a-circle",
  title: "Count Lattice Points Inside a Circle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-lattice-points-inside-a-circle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

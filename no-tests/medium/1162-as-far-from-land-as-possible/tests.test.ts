import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1162,
  slug: "as-far-from-land-as-possible",
  title: "As Far from Land as Possible",
  difficulty: "medium",
  url: "https://leetcode.com/problems/as-far-from-land-as-possible/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

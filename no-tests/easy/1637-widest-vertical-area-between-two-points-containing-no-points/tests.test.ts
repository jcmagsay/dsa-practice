import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1637,
  slug: "widest-vertical-area-between-two-points-containing-no-points",
  title: "Widest Vertical Area Between Two Points Containing No Points",
  difficulty: "easy",
  url: "https://leetcode.com/problems/widest-vertical-area-between-two-points-containing-no-points/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

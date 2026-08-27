import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1217,
  slug: "minimum-cost-to-move-chips-to-the-same-position",
  title: "Minimum Cost to Move Chips to The Same Position",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 888,
  slug: "fair-candy-swap",
  title: "Fair Candy Swap",
  difficulty: "easy",
  url: "https://leetcode.com/problems/fair-candy-swap/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

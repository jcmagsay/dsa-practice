import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2354,
  slug: "number-of-excellent-pairs",
  title: "Number of Excellent Pairs",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-excellent-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

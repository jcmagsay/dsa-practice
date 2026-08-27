import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 777,
  slug: "swap-adjacent-in-lr-string",
  title: "Swap Adjacent in LR String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/swap-adjacent-in-lr-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

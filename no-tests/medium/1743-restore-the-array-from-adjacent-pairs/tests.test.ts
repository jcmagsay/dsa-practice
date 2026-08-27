import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1743,
  slug: "restore-the-array-from-adjacent-pairs",
  title: "Restore the Array From Adjacent Pairs",
  difficulty: "medium",
  url: "https://leetcode.com/problems/restore-the-array-from-adjacent-pairs/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

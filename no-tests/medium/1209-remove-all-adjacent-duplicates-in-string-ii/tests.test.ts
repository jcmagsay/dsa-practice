import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1209,
  slug: "remove-all-adjacent-duplicates-in-string-ii",
  title: "Remove All Adjacent Duplicates in String II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

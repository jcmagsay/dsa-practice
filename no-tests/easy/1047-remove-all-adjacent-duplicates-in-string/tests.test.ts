import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1047,
  slug: "remove-all-adjacent-duplicates-in-string",
  title: "Remove All Adjacent Duplicates In String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

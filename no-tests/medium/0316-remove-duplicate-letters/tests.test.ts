import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 316,
  slug: "remove-duplicate-letters",
  title: "Remove Duplicate Letters",
  difficulty: "medium",
  url: "https://leetcode.com/problems/remove-duplicate-letters/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

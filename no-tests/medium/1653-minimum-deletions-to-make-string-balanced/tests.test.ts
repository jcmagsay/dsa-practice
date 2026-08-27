import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1653,
  slug: "minimum-deletions-to-make-string-balanced",
  title: "Minimum Deletions to Make String Balanced",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-deletions-to-make-string-balanced/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

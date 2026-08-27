import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3085,
  slug: "minimum-deletions-to-make-string-k-special",
  title: "Minimum Deletions to Make String K-Special",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-deletions-to-make-string-k-special/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

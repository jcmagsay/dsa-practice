import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3460,
  slug: "longest-common-prefix-after-at-most-one-removal",
  title: "Longest Common Prefix After at Most One Removal",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-common-prefix-after-at-most-one-removal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

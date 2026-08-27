import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1923,
  slug: "longest-common-subpath",
  title: "Longest Common Subpath",
  difficulty: "hard",
  url: "https://leetcode.com/problems/longest-common-subpath/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3043,
  slug: "find-the-length-of-the-longest-common-prefix",
  title: "Find the Length of the Longest Common Prefix",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-length-of-the-longest-common-prefix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

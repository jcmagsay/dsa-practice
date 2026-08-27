import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 388,
  slug: "longest-absolute-file-path",
  title: "Longest Absolute File Path",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-absolute-file-path/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

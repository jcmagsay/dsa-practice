import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3090,
  slug: "maximum-length-substring-with-two-occurrences",
  title: "Maximum Length Substring With Two Occurrences",
  difficulty: "easy",
  url: "https://leetcode.com/problems/maximum-length-substring-with-two-occurrences/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

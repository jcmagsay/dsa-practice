import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2609,
  slug: "find-the-longest-balanced-substring-of-a-binary-string",
  title: "Find the Longest Balanced Substring of a Binary String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-longest-balanced-substring-of-a-binary-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

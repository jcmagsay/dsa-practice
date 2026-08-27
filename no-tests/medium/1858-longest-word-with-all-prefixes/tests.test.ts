import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1858,
  slug: "longest-word-with-all-prefixes",
  title: "Longest Word With All Prefixes",
  difficulty: "medium",
  url: "https://leetcode.com/problems/longest-word-with-all-prefixes/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

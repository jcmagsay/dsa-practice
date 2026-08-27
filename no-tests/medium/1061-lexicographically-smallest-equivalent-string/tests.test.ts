import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1061,
  slug: "lexicographically-smallest-equivalent-string",
  title: "Lexicographically Smallest Equivalent String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lexicographically-smallest-equivalent-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

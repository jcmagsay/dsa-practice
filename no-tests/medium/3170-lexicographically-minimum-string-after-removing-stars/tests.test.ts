import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3170,
  slug: "lexicographically-minimum-string-after-removing-stars",
  title: "Lexicographically Minimum String After Removing Stars",
  difficulty: "medium",
  url: "https://leetcode.com/problems/lexicographically-minimum-string-after-removing-stars/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2696,
  slug: "minimum-string-length-after-removing-substrings",
  title: "Minimum String Length After Removing Substrings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-string-length-after-removing-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

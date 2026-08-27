import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3337,
  slug: "total-characters-in-string-after-transformations-ii",
  title: "Total Characters in String After Transformations II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/total-characters-in-string-after-transformations-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

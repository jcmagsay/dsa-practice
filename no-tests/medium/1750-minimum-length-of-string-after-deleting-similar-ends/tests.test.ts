import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1750,
  slug: "minimum-length-of-string-after-deleting-similar-ends",
  title: "Minimum Length of String After Deleting Similar Ends",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-length-of-string-after-deleting-similar-ends/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

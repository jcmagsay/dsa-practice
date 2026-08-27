import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2262,
  slug: "total-appeal-of-a-string",
  title: "Total Appeal of A String",
  difficulty: "hard",
  url: "https://leetcode.com/problems/total-appeal-of-a-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

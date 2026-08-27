import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2182,
  slug: "construct-string-with-repeat-limit",
  title: "Construct String With Repeat Limit",
  difficulty: "medium",
  url: "https://leetcode.com/problems/construct-string-with-repeat-limit/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

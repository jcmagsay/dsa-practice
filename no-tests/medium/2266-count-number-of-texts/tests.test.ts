import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2266,
  slug: "count-number-of-texts",
  title: "Count Number of Texts",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-texts/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

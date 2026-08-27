import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 694,
  slug: "number-of-distinct-islands",
  title: "Number of Distinct Islands",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-distinct-islands/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

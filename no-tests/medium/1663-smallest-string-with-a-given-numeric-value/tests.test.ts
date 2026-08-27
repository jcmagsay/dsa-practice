import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1663,
  slug: "smallest-string-with-a-given-numeric-value",
  title: "Smallest String With A Given Numeric Value",
  difficulty: "medium",
  url: "https://leetcode.com/problems/smallest-string-with-a-given-numeric-value/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

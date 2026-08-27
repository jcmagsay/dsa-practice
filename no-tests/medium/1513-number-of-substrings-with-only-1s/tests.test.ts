import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1513,
  slug: "number-of-substrings-with-only-1s",
  title: "Number of Substrings With Only 1s",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-substrings-with-only-1s/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

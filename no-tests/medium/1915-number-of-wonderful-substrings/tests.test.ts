import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1915,
  slug: "number-of-wonderful-substrings",
  title: "Number of Wonderful Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-wonderful-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

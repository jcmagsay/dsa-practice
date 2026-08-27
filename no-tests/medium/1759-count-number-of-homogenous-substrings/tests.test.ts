import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1759,
  slug: "count-number-of-homogenous-substrings",
  title: "Count Number of Homogenous Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/count-number-of-homogenous-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

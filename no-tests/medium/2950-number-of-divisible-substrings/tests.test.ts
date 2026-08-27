import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2950,
  slug: "number-of-divisible-substrings",
  title: "Number of Divisible Substrings",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-divisible-substrings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

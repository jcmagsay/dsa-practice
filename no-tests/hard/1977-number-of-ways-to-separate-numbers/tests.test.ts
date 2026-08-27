import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1977,
  slug: "number-of-ways-to-separate-numbers",
  title: "Number of Ways to Separate Numbers",
  difficulty: "hard",
  url: "https://leetcode.com/problems/number-of-ways-to-separate-numbers/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1071,
  slug: "greatest-common-divisor-of-strings",
  title: "Greatest Common Divisor of Strings",
  difficulty: "easy",
  url: "https://leetcode.com/problems/greatest-common-divisor-of-strings/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

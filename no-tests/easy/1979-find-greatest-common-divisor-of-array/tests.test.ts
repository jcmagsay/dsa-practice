import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1979,
  slug: "find-greatest-common-divisor-of-array",
  title: "Find Greatest Common Divisor of Array",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-greatest-common-divisor-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

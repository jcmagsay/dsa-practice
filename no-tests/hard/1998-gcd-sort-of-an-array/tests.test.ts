import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1998,
  slug: "gcd-sort-of-an-array",
  title: "GCD Sort of an Array",
  difficulty: "hard",
  url: "https://leetcode.com/problems/gcd-sort-of-an-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

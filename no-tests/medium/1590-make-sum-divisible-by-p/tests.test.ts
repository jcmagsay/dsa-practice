import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1590,
  slug: "make-sum-divisible-by-p",
  title: "Make Sum Divisible by P",
  difficulty: "medium",
  url: "https://leetcode.com/problems/make-sum-divisible-by-p/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

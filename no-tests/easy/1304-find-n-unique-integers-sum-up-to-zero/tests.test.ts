import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1304,
  slug: "find-n-unique-integers-sum-up-to-zero",
  title: "Find N Unique Integers Sum up to Zero",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-n-unique-integers-sum-up-to-zero/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2455,
  slug: "average-value-of-even-numbers-that-are-divisible-by-three",
  title: "Average Value of Even Numbers That Are Divisible by Three",
  difficulty: "easy",
  url: "https://leetcode.com/problems/average-value-of-even-numbers-that-are-divisible-by-three/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2342,
  slug: "max-sum-of-a-pair-with-equal-sum-of-digits",
  title: "Max Sum of a Pair With Equal Sum of Digits",
  difficulty: "medium",
  url: "https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2177,
  slug: "find-three-consecutive-integers-that-sum-to-a-given-number",
  title: "Find Three Consecutive Integers That Sum to a Given Number",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-three-consecutive-integers-that-sum-to-a-given-number/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

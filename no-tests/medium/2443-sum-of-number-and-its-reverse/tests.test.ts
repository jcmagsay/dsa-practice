import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2443,
  slug: "sum-of-number-and-its-reverse",
  title: "Sum of Number and Its Reverse",
  difficulty: "medium",
  url: "https://leetcode.com/problems/sum-of-number-and-its-reverse/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

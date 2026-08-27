import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 795,
  slug: "number-of-subarrays-with-bounded-maximum",
  title: "Number of Subarrays with Bounded Maximum",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subarrays-with-bounded-maximum/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

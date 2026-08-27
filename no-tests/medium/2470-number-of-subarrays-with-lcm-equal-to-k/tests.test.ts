import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2470,
  slug: "number-of-subarrays-with-lcm-equal-to-k",
  title: "Number of Subarrays With LCM Equal to K",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-subarrays-with-lcm-equal-to-k/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1353,
  slug: "maximum-number-of-events-that-can-be-attended",
  title: "Maximum Number of Events That Can Be Attended",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-number-of-events-that-can-be-attended/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

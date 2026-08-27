import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2715,
  slug: "timeout-cancellation",
  title: "Timeout Cancellation",
  difficulty: "easy",
  url: "https://leetcode.com/problems/timeout-cancellation/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

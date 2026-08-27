import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 926,
  slug: "flip-string-to-monotone-increasing",
  title: "Flip String to Monotone Increasing",
  difficulty: "medium",
  url: "https://leetcode.com/problems/flip-string-to-monotone-increasing/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

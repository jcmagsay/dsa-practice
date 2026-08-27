import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 962,
  slug: "maximum-width-ramp",
  title: "Maximum Width Ramp",
  difficulty: "medium",
  url: "https://leetcode.com/problems/maximum-width-ramp/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

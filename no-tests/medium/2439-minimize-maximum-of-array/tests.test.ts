import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2439,
  slug: "minimize-maximum-of-array",
  title: "Minimize Maximum of Array",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimize-maximum-of-array/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

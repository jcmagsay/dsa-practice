import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 478,
  slug: "generate-random-point-in-a-circle",
  title: "Generate Random Point in a Circle",
  difficulty: "medium",
  url: "https://leetcode.com/problems/generate-random-point-in-a-circle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

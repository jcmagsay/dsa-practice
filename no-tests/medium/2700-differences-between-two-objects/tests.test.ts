import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2700,
  slug: "differences-between-two-objects",
  title: "Differences Between Two Objects",
  difficulty: "medium",
  url: "https://leetcode.com/problems/differences-between-two-objects/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

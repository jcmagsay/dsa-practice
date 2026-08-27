import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 997,
  slug: "find-the-town-judge",
  title: "Find the Town Judge",
  difficulty: "easy",
  url: "https://leetcode.com/problems/find-the-town-judge/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

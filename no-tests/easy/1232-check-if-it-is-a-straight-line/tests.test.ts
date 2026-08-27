import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1232,
  slug: "check-if-it-is-a-straight-line",
  title: "Check If It Is a Straight Line",
  difficulty: "easy",
  url: "https://leetcode.com/problems/check-if-it-is-a-straight-line/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

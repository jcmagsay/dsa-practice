import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2383,
  slug: "minimum-hours-of-training-to-win-a-competition",
  title: "Minimum Hours of Training to Win a Competition",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-hours-of-training-to-win-a-competition/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

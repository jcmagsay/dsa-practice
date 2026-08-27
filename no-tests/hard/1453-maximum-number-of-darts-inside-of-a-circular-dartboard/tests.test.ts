import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1453,
  slug: "maximum-number-of-darts-inside-of-a-circular-dartboard",
  title: "Maximum Number of Darts Inside of a Circular Dartboard",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-number-of-darts-inside-of-a-circular-dartboard/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

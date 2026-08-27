import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 803,
  slug: "bricks-falling-when-hit",
  title: "Bricks Falling When Hit",
  difficulty: "hard",
  url: "https://leetcode.com/problems/bricks-falling-when-hit/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 404,
  slug: "sum-of-left-leaves",
  title: "Sum of Left Leaves",
  difficulty: "easy",
  url: "https://leetcode.com/problems/sum-of-left-leaves/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

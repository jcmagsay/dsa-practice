import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2061,
  slug: "number-of-spaces-cleaning-robot-cleaned",
  title: "Number of Spaces Cleaning Robot Cleaned",
  difficulty: "medium",
  url: "https://leetcode.com/problems/number-of-spaces-cleaning-robot-cleaned/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 923,
  slug: "3sum-with-multiplicity",
  title: "3Sum With Multiplicity",
  difficulty: "medium",
  url: "https://leetcode.com/problems/3sum-with-multiplicity/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

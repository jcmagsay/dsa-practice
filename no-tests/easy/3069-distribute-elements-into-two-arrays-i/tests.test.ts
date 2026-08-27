import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3069,
  slug: "distribute-elements-into-two-arrays-i",
  title: "Distribute Elements Into Two Arrays I",
  difficulty: "easy",
  url: "https://leetcode.com/problems/distribute-elements-into-two-arrays-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

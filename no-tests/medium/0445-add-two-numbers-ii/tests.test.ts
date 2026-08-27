import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 445,
  slug: "add-two-numbers-ii",
  title: "Add Two Numbers II",
  difficulty: "medium",
  url: "https://leetcode.com/problems/add-two-numbers-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 775,
  slug: "global-and-local-inversions",
  title: "Global and Local Inversions",
  difficulty: "medium",
  url: "https://leetcode.com/problems/global-and-local-inversions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

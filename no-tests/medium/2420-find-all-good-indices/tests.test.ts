import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2420,
  slug: "find-all-good-indices",
  title: "Find All Good Indices",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-all-good-indices/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

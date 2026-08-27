import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 277,
  slug: "find-the-celebrity",
  title: "Find the Celebrity",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-the-celebrity/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

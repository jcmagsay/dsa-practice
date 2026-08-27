import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2446,
  slug: "determine-if-two-events-have-conflict",
  title: "Determine if Two Events Have Conflict",
  difficulty: "easy",
  url: "https://leetcode.com/problems/determine-if-two-events-have-conflict/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

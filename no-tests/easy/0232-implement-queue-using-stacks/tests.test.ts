import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 232,
  slug: "implement-queue-using-stacks",
  title: "Implement Queue using Stacks",
  difficulty: "easy",
  url: "https://leetcode.com/problems/implement-queue-using-stacks/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

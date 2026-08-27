import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3023,
  slug: "find-pattern-in-infinite-stream-i",
  title: "Find Pattern in Infinite Stream I",
  difficulty: "medium",
  url: "https://leetcode.com/problems/find-pattern-in-infinite-stream-i/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

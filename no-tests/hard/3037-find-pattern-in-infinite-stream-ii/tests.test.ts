import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3037,
  slug: "find-pattern-in-infinite-stream-ii",
  title: "Find Pattern in Infinite Stream II",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-pattern-in-infinite-stream-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

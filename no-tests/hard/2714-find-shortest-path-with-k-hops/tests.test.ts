import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2714,
  slug: "find-shortest-path-with-k-hops",
  title: "Find Shortest Path with K Hops",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-shortest-path-with-k-hops/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

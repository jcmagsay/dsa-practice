import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2904,
  slug: "shortest-and-lexicographically-smallest-beautiful-string",
  title: "Shortest and Lexicographically Smallest Beautiful String",
  difficulty: "medium",
  url: "https://leetcode.com/problems/shortest-and-lexicographically-smallest-beautiful-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

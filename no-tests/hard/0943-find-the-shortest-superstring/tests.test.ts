import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 943,
  slug: "find-the-shortest-superstring",
  title: "Find the Shortest Superstring",
  difficulty: "hard",
  url: "https://leetcode.com/problems/find-the-shortest-superstring/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

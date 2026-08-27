import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2551,
  slug: "put-marbles-in-bags",
  title: "Put Marbles in Bags",
  difficulty: "hard",
  url: "https://leetcode.com/problems/put-marbles-in-bags/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

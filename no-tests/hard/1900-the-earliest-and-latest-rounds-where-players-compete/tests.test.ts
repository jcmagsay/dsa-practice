import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1900,
  slug: "the-earliest-and-latest-rounds-where-players-compete",
  title: "The Earliest and Latest Rounds Where Players Compete",
  difficulty: "hard",
  url: "https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

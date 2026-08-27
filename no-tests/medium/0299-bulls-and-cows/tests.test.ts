import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 299,
  slug: "bulls-and-cows",
  title: "Bulls and Cows",
  difficulty: "medium",
  url: "https://leetcode.com/problems/bulls-and-cows/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1307,
  slug: "verbal-arithmetic-puzzle",
  title: "Verbal Arithmetic Puzzle",
  difficulty: "hard",
  url: "https://leetcode.com/problems/verbal-arithmetic-puzzle/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

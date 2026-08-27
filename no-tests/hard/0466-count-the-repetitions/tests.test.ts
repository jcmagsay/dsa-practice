import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 466,
  slug: "count-the-repetitions",
  title: "Count The Repetitions",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-the-repetitions/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

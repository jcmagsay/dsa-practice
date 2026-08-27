import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1617,
  slug: "count-subtrees-with-max-distance-between-cities",
  title: "Count Subtrees With Max Distance Between Cities",
  difficulty: "hard",
  url: "https://leetcode.com/problems/count-subtrees-with-max-distance-between-cities/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

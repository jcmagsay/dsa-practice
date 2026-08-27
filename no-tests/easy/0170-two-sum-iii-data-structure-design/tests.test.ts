import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 170,
  slug: "two-sum-iii-data-structure-design",
  title: "Two Sum III - Data structure design",
  difficulty: "easy",
  url: "https://leetcode.com/problems/two-sum-iii-data-structure-design/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

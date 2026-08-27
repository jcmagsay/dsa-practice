import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3369,
  slug: "design-an-array-statistics-tracker",
  title: "Design an Array Statistics Tracker",
  difficulty: "hard",
  url: "https://leetcode.com/problems/design-an-array-statistics-tracker/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

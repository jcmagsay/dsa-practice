import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3477,
  slug: "fruits-into-baskets-ii",
  title: "Fruits Into Baskets II",
  difficulty: "easy",
  url: "https://leetcode.com/problems/fruits-into-baskets-ii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

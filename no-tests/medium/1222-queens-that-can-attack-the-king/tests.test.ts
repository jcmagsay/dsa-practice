import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1222,
  slug: "queens-that-can-attack-the-king",
  title: "Queens That Can Attack the King",
  difficulty: "medium",
  url: "https://leetcode.com/problems/queens-that-can-attack-the-king/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

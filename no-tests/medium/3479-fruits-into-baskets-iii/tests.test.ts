import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3479,
  slug: "fruits-into-baskets-iii",
  title: "Fruits Into Baskets III",
  difficulty: "medium",
  url: "https://leetcode.com/problems/fruits-into-baskets-iii/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

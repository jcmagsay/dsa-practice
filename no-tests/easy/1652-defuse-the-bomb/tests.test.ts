import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1652,
  slug: "defuse-the-bomb",
  title: "Defuse the Bomb",
  difficulty: "easy",
  url: "https://leetcode.com/problems/defuse-the-bomb/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

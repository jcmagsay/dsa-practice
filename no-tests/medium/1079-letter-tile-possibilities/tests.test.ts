import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1079,
  slug: "letter-tile-possibilities",
  title: "Letter Tile Possibilities",
  difficulty: "medium",
  url: "https://leetcode.com/problems/letter-tile-possibilities/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

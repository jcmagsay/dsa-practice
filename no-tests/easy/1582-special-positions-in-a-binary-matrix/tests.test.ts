import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 1582,
  slug: "special-positions-in-a-binary-matrix",
  title: "Special Positions in a Binary Matrix",
  difficulty: "easy",
  url: "https://leetcode.com/problems/special-positions-in-a-binary-matrix/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

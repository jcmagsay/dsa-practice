import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2312,
  slug: "selling-pieces-of-wood",
  title: "Selling Pieces of Wood",
  difficulty: "hard",
  url: "https://leetcode.com/problems/selling-pieces-of-wood/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

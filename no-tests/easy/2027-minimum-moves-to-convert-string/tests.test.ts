import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2027,
  slug: "minimum-moves-to-convert-string",
  title: "Minimum Moves to Convert String",
  difficulty: "easy",
  url: "https://leetcode.com/problems/minimum-moves-to-convert-string/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

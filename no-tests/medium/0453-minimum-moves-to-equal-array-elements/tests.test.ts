import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 453,
  slug: "minimum-moves-to-equal-array-elements",
  title: "Minimum Moves to Equal Array Elements",
  difficulty: "medium",
  url: "https://leetcode.com/problems/minimum-moves-to-equal-array-elements/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 3279,
  slug: "maximum-total-area-occupied-by-pistons",
  title: "Maximum Total Area Occupied by Pistons",
  difficulty: "hard",
  url: "https://leetcode.com/problems/maximum-total-area-occupied-by-pistons/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);

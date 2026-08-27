import DsaSolutions, { type DsaSolution } from "../../../DsaSolution.ts";
import { solve, type Args, type Result } from "./solution.ts";

const solution: DsaSolution<Args, Result> = {
  id: 2499,
  slug: "minimum-total-cost-to-make-arrays-unequal",
  title: "Minimum Total Cost to Make Arrays Unequal",
  difficulty: "hard",
  url: "https://leetcode.com/problems/minimum-total-cost-to-make-arrays-unequal/",
  solve,
  // TODO: replace unknown types and add reviewed core + edge cases.
  tests: { obvious: [], edgeCases: [] },
};

DsaSolutions.register(solution);
